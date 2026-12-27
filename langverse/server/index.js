const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const fs = require("fs");
const path = require("path");
const seed = require("./data/courses");

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || "langverse-dev-secret-key-change-in-prod";
// 运行时数据目录：容器只读文件系统下使用 TMPDIR（/tmp 兜底），本地开发仍落在项目内
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

// ---------- 简易 JSON 文件数据库 ----------
function loadDB() {
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  } catch {
    return { users: [], posts: [], seq: 1 };
  }
}
function saveDB(db) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}
let db = loadDB();

app.use(express.json({ limit: "1mb", type: ["application/json", "text/plain"] }));
app.use(express.static(path.join(__dirname, "..", "public")));

// ---------- 工具 ----------
function publicUser(u) {
  const { password, ...rest } = u;
  return rest;
}
function auth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: "未登录" });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const user = db.users.find((u) => u.id === payload.uid);
    if (!user) return res.status(401).json({ error: "用户不存在" });
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ error: "登录已过期" });
  }
}

// 成就检测：在每次进度上报后评估
function evaluateAchievements(user) {
  const stats = user.stats || {};
  const got = user.achievements || [];
  const newly = [];
  for (const a of seed.achievements) {
    if (got.includes(a.id)) continue;
    let ok = false;
    const c = a.condition;
    if (c.type === "words") ok = (stats.words || 0) >= c.value;
    else if (c.type === "grammar") ok = (stats.grammar || 0) >= c.value;
    else if (c.type === "listen") ok = (stats.listen || 0) >= c.value;
    else if (c.type === "speak") ok = (stats.speak || 0) >= c.value;
    else if (c.type === "streak") ok = (stats.streak || 0) >= c.value;
    else if (c.type === "level_done") {
      const done = Object.values(user.progress || {}).some((p) =>
        Object.values(p.units || {}).some((u) => (u.completedModules || []).includes("__level_done__"))
      );
      ok = done;
    } else if (c.type === "languages") {
      ok = Object.keys(user.progress || {}).length >= c.value;
    }
    if (ok) {
      got.push(a.id);
      newly.push(a);
    }
  }
  user.achievements = got;
  return newly;
}

// ---------- 认证 ----------
app.post("/api/auth/register", (req, res) => {
  const { username, password, nickname } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: "用户名和密码必填" });
  if (username.length < 3) return res.status(400).json({ error: "用户名至少 3 个字符" });
  if (password.length < 6) return res.status(400).json({ error: "密码至少 6 位" });
  if (db.users.some((u) => u.username === username))
    return res.status(409).json({ error: "用户名已被注册" });
  const user = {
    id: db.seq++,
    username,
    nickname: nickname || username,
    password: bcrypt.hashSync(password, 8),
    createdAt: new Date().toISOString(),
    stats: { words: 0, grammar: 0, listen: 0, speak: 0, streak: 0, lastStudyDate: null },
    progress: {}, // { courseId: { units: { unitId: { completedModules: [...], scores: {} } } } }
    achievements: [],
    preferences: { languages: [], levelGoal: "A1" }
  };
  db.users.push(user);
  saveDB(db);
  const token = jwt.sign({ uid: user.id }, JWT_SECRET, { expiresIn: "7d" });
  res.json({ token, user: publicUser(user) });
});

app.post("/api/auth/login", (req, res) => {
  const { username, password } = req.body || {};
  const user = db.users.find((u) => u.username === username);
  if (!user || !bcrypt.compareSync(password || "", user.password))
    return res.status(401).json({ error: "用户名或密码错误" });
  const token = jwt.sign({ uid: user.id }, JWT_SECRET, { expiresIn: "7d" });
  res.json({ token, user: publicUser(user) });
});

app.get("/api/me", auth, (req, res) => {
  res.json({ user: publicUser(req.user) });
});

// ---------- 课程体系 ----------
app.get("/api/courses", (req, res) => {
  // 仅返回大纲（不携带题目），减小体积
  const outline = seed.courses.map((c) => ({
    id: c.id, lang: c.lang, langName: c.langName, level: c.level, levelName: c.levelName,
    title: c.title, emoji: c.emoji, color: c.color, description: c.description,
    units: c.units.map((u) => ({
      id: u.id, title: u.title,
      counts: { word: u.word.length, grammar: u.grammar.length, listen: u.listen.length, speak: u.speak.length }
    }))
  }));
  res.json({ courses: outline, achievements: seed.achievements });
});

app.get("/api/courses/:courseId", (req, res) => {
  const c = seed.courses.find((x) => x.id === req.params.courseId);
  if (!c) return res.status(404).json({ error: "课程不存在" });
  res.json({ course: c });
});

// ---------- 学习进度上报 ----------
// body: { courseId, unitId, module: 'word'|'grammar'|'listen'|'speak', score }
app.post("/api/progress", auth, (req, res) => {
  const { courseId, unitId, module, score } = req.body || {};
  const user = req.user;
  if (!courseId || !unitId || !module) return res.status(400).json({ error: "参数不完整" });

  user.progress[courseId] = user.progress[courseId] || { units: {} };
  const u = (user.progress[courseId].units[unitId] =
    user.progress[courseId].units[unitId] || { completedModules: [], scores: {} });
  if (!u.completedModules.includes(module)) u.completedModules.push(module);
  u.scores[module] = Math.max(u.scores[module] || 0, Math.round(score || 0));

  // 统计计数（每模块首次完成计一次）
  const statKey = module;
  if (!user.progress[courseId].units[unitId].__counted) user.progress[courseId].units[unitId].__counted = {};
  if (!u.__counted[module]) {
    u.__counted[module] = true;
    user.stats[statKey] = (user.stats[statKey] || 0) + 1;
  }

  // 连续打卡
  const today = new Date().toISOString().slice(0, 10);
  const last = user.stats.lastStudyDate;
  if (last !== today) {
    const yest = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    user.stats.streak = last === yest ? (user.stats.streak || 0) + 1 : 1;
    user.stats.lastStudyDate = today;
  }

  // 语言偏好（用于多语行者成就）
  const course = seed.courses.find((c) => c.id === courseId);
  if (course && !user.preferences.languages.includes(course.lang)) {
    user.preferences.languages.push(course.lang);
  }

  const newly = evaluateAchievements(user);
  saveDB(db);
  res.json({ progress: user.progress, stats: user.stats, newAchievements: newly });
});

// ---------- 个性化路径推荐 ----------
app.get("/api/recommend", auth, (req, res) => {
  const user = req.user;
  const picks = [];
  // 规则1：用户正在学的语言中，未完成单元最多的课程 → 继续推进
  for (const courseId of Object.keys(user.progress || {})) {
    const c = seed.courses.find((x) => x.id === courseId);
    if (!c) continue;
    const doneUnits = c.units.filter((u) => {
      const pu = (user.progress[courseId].units || {})[u.id];
      return pu && pu.completedModules.length >= 4;
    });
    if (doneUnits.length < c.units.length) {
      picks.push({ reason: "继续推进已在学的课程", courseId: c.id, priority: 10 });
    } else {
      // 该课程全部完成 → 推荐更高一阶
      const next = seed.courses.find((x) => x.lang === c.lang && x.level === nextLevel(c.level));
      if (next) picks.push({ reason: `升级到 ${next.level}`, courseId: next.id, priority: 9 });
    }
  }
  // 规则2：还没开始学任何语言 → 推荐热门 A1
  if (picks.length === 0) {
    for (const c of seed.courses.filter((x) => x.level === "A1")) {
      picks.push({ reason: "零基础入门首选", courseId: c.id, priority: 5 });
    }
  }
  // 规则3：只学了1门语言 → 推荐第二门
  const langs = new Set(seed.courses.filter((c) => user.progress[c.id]).map((c) => c.lang));
  if (langs.size === 1) {
    const other = seed.courses.find((c) => c.level === "A1" && !langs.has(c.lang));
    if (other) picks.push({ reason: "多语行者：再学一门语言", courseId: other.id, priority: 7 });
  }
  picks.sort((a, b) => b.priority - a.priority);
  const result = picks.slice(0, 4).map((p) => {
    const c = seed.courses.find((x) => x.id === p.courseId);
    return { ...p, title: c.title, emoji: c.emoji, color: c.color, langName: c.langName, level: c.level };
  });
  res.json({ recommendations: result });
});
function nextLevel(level) {
  return { A1: "A2", A2: "B1", B1: "B2" }[level] || null;
}

// ---------- 社区 ----------
app.get("/api/posts", (req, res) => {
  const posts = (db.posts || [])
    .slice()
    .sort((a, b) => b.likes - a.likes || b.createdAt.localeCompare(a.createdAt))
    .map((p) => {
      const author = db.users.find((u) => u.id === p.authorId);
      return { ...p, authorName: author ? author.nickname : "已注销用户" };
    });
  res.json({ posts });
});

app.post("/api/posts", auth, (req, res) => {
  const { title, content, lang } = req.body || {};
  if (!title || !content) return res.status(400).json({ error: "标题和内容必填" });
  const post = {
    id: db.seq++,
    authorId: req.user.id,
    title: title.slice(0, 80),
    content: content.slice(0, 2000),
    lang: lang || "general",
    likes: 0,
    likedBy: [],
    comments: [],
    createdAt: new Date().toISOString()
  };
  db.posts.push(post);
  saveDB(db);
  res.json({ post });
});

app.post("/api/posts/:id/like", auth, (req, res) => {
  const post = db.posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: "帖子不存在" });
  const idx = post.likedBy.indexOf(req.user.id);
  if (idx >= 0) {
    post.likedBy.splice(idx, 1);
    post.likes--;
  } else {
    post.likedBy.push(req.user.id);
    post.likes++;
  }
  saveDB(db);
  res.json({ likes: post.likes, liked: idx < 0 });
});

app.post("/api/posts/:id/comments", auth, (req, res) => {
  const post = db.posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: "帖子不存在" });
  const content = (req.body.content || "").toString().slice(0, 500);
  if (!content) return res.status(400).json({ error: "评论不能为空" });
  const comment = { id: db.seq++, authorId: req.user.id, authorName: req.user.nickname, content, createdAt: new Date().toISOString() };
  post.comments.push(comment);
  saveDB(db);
  res.json({ comment });
});

// ---------- 前端 SPA 回退 ----------
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`LangVerse server running on http://0.0.0.0:${PORT}`);
});
