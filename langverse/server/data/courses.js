// 课程种子数据：英 / 日 / 韩 × 分级（A1 入门 → B2 进阶）× 模块（word 单词记忆 / grammar 语法 / listen 听力 / speak 口语）
module.exports = {
  courses: [
    // ================= 英语 =================
    {
      id: "en-a1", lang: "en", langName: "英语", level: "A1", levelName: "入门级",
      title: "英语 A1 · 日常起步", emoji: "🇬🇧", color: "#3b82f6",
      description: "从问候、数字、基础购物开始，建立英语第一印象。",
      units: [
        {
          id: "en-a1-u1", title: "第1单元 · 问候与自我介绍",
          word: [
            { word: "hello", roman: "hə-ˈləʊ", meaning: "你好", example: "Hello, nice to meet you.", exampleCn: "你好，很高兴认识你。" },
            { word: "name", roman: "neɪm", meaning: "名字", example: "My name is Anna.", exampleCn: "我的名字叫安娜。" },
            { word: "friend", roman: "frend", meaning: "朋友", example: "She is my best friend.", exampleCn: "她是我最好的朋友。" },
            { word: "morning", roman: "ˈmɔːnɪŋ", meaning: "早上", example: "Good morning!", exampleCn: "早上好！" },
            { word: "welcome", roman: "ˈwelkəm", meaning: "欢迎", example: "Welcome to our school.", exampleCn: "欢迎来到我们学校。" }
          ],
          grammar: [
            { q: "I ___ a student.（我是一名学生）", options: ["am", "is", "are"], answer: 0, explain: "第一人称 I 固定搭配 be 动词 am。" },
            { q: "This ___ my teacher.（这是我的老师）", options: ["are", "is", "am"], answer: 1, explain: "This 是单数，搭配 is。" },
            { q: "— How ___ you? — I am fine.", options: ["is", "am", "are"], answer: 2, explain: "第二人称 you 搭配 are。" }
          ],
          listen: [
            { audio: "Hello, my name is Anna. Nice to meet you.", cn: "你好，我叫安娜。很高兴认识你。", q: "说话人叫什么名字？", options: ["Anna", "Tom", "Lucy"], answer: 0 },
            { audio: "Good morning, welcome to our class.", cn: "早上好，欢迎来到我们班。", q: "这是什么时候说的话？", options: ["晚上", "早上", "下午"], answer: 1 }
          ],
          speak: [
            { text: "Hello, nice to meet you.", cn: "你好，很高兴认识你。", tip: "注意 nice 的 /s/ 与 meet 的长音 /iː/" },
            { text: "My name is Anna. I am a student.", cn: "我叫安娜，我是一名学生。", tip: "name 不要吞尾音 /m/" }
          ]
        },
        {
          id: "en-a1-u2", title: "第2单元 · 数字与购物",
          word: [
            { word: "apple", roman: "ˈæpl", meaning: "苹果", example: "I eat an apple a day.", exampleCn: "我每天吃一个苹果。" },
            { word: "money", roman: "ˈmʌni", meaning: "钱", example: "I have some money.", exampleCn: "我有一些钱。" },
            { word: "buy", roman: "baɪ", meaning: "买", example: "I buy a book.", exampleCn: "我买一本书。" },
            { word: "price", roman: "praɪs", meaning: "价格", example: "The price is five dollars.", exampleCn: "价格是五美元。" },
            { word: "thank", roman: "θæŋk", meaning: "感谢", example: "Thank you very much.", exampleCn: "非常感谢你。" }
          ],
          grammar: [
            { q: "I have ___ apple.", options: ["a", "an", "the"], answer: 1, explain: "apple 以元音 /æ/ 开头，用 an。" },
            { q: "How much ___ it?", options: ["is", "are", "am"], answer: 0, explain: "it 是单数，用 is。" },
            { q: "I want ___ buy a book.", options: ["to", "for", "of"], answer: 0, explain: "want to do sth. 想要做某事。" }
          ],
          listen: [
            { audio: "The apple is two dollars. How many do you want?", cn: "苹果两美元一个。你想要几个？", q: "苹果的价格是多少？", options: ["一美元", "两美元", "五美元"], answer: 1 },
            { audio: "Thank you very much. Have a nice day!", cn: "非常感谢。祝你愉快的一天！", q: "店员最后说了什么？", options: ["再见慢走", "祝你愉快", "欢迎再来"], answer: 1 }
          ],
          speak: [
            { text: "How much is it? I want to buy two.", cn: "这个多少钱？我想买两个。", tip: "How much 连读时 /w/ 轻读" },
            { text: "Thank you very much.", cn: "非常感谢你。", tip: "thank 的咬舌音 /θ/ 要到位" }
          ]
        }
      ]
    },
    {
      id: "en-a2", lang: "en", langName: "英语", level: "A2", levelName: "进阶级",
      title: "英语 A2 · 出行与生活", emoji: "🇬🇧", color: "#3b82f6",
      description: "问路、点餐、预约，从容应对旅行与日常社交。",
      units: [
        {
          id: "en-a2-u1", title: "第1单元 · 问路与交通",
          word: [
            { word: "station", roman: "ˈsteɪʃn", meaning: "车站", example: "Where is the station?", exampleCn: "车站在哪里？" },
            { word: "left", roman: "left", meaning: "左边", example: "Turn left at the corner.", exampleCn: "在拐角处左转。" },
            { word: "straight", roman: "streɪt", meaning: "直行", example: "Go straight for two blocks.", exampleCn: "直走两个街区。" },
            { word: "bus", roman: "bʌs", meaning: "公交车", example: "The bus comes every ten minutes.", exampleCn: "公交车每十分钟一班。" },
            { word: "map", roman: "mæp", meaning: "地图", example: "Can I see the map?", exampleCn: "我能看一下地图吗？" }
          ],
          grammar: [
            { q: "Can you tell me ___ the station is?", options: ["what", "where", "when"], answer: 1, explain: "询问地点用 where 引导宾语从句。" },
            { q: "Go straight, then turn ___ right.", options: ["the", "a", "（不填）"], answer: 2, explain: "turn right / left 中间不加冠词。" },
            { q: "The bus ___ at 8 o'clock every morning.", options: ["leave", "leaves", "leaving"], answer: 1, explain: "一般现在时，主语单数用第三人称单数。" }
          ],
          listen: [
            { audio: "Go straight for two blocks, then turn left. The station is on your right.", cn: "直走两个街区然后左转，车站就在你右边。", q: "车站在哪个方向？", options: ["左边", "右边", "正前方"], answer: 1 },
            { audio: "Sorry, I am new here. You can ask the policeman.", cn: "抱歉，我是新来的。你可以问警察。", q: "说话人建议怎么做？", options: ["坐公交", "问警察", "看地图"], answer: 1 }
          ],
          speak: [
            { text: "Excuse me, where is the station?", cn: "打扰一下，车站在哪里？", tip: "Excuse me 用于开口前的礼貌用语" },
            { text: "Go straight, then turn left.", cn: "直走，然后左转。", tip: "straight 的 /eɪ/ 要饱满" }
          ]
        },
        {
          id: "en-a2-u2", title: "第2单元 · 餐厅点餐",
          word: [
            { word: "menu", roman: "ˈmenjuː", meaning: "菜单", example: "Can I see the menu?", exampleCn: "我可以看下菜单吗？" },
            { word: "order", roman: "ˈɔːdə", meaning: "点餐；订单", example: "Are you ready to order?", exampleCn: "准备好点餐了吗？" },
            { word: "delicious", roman: "dɪˈlɪʃəs", meaning: "美味的", example: "The food is delicious.", exampleCn: "食物很美味。" },
            { word: "bill", roman: "bɪl", meaning: "账单", example: "Can we have the bill?", exampleCn: "我们可以结账吗？" },
            { word: "water", roman: "ˈwɔːtə", meaning: "水", example: "A glass of water, please.", exampleCn: "请给我一杯水。" }
          ],
          grammar: [
            { q: "I would like ___ coffee.", options: ["a cup of", "a cup", "cup of"], answer: 0, explain: "不可数名词用量词 a cup of 表示。" },
            { q: "___ the bill, please.", options: ["I like", "I'd like", "I am like"], answer: 1, explain: "I'd like = I would like，礼貌表达需求。" },
            { q: "This dish is ___ than that one.", options: ["delicious", "more delicious", "most delicious"], answer: 1, explain: "多音节形容词比较级用 more。" }
          ],
          listen: [
            { audio: "Are you ready to order? We have fish and chips today.", cn: "准备好点餐了吗？我们今天有炸鱼薯条。", q: "今天的特色菜是什么？", options: ["牛排", "炸鱼薯条", "沙拉"], answer: 1 },
            { audio: "The bill is thirty dollars. Would you like a receipt?", cn: "账单是三十美元。需要小票吗？", q: "账单金额是多少？", options: ["十三美元", "三十美元", "三十三美元"], answer: 1 }
          ],
          speak: [
            { text: "Can I see the menu, please?", cn: "请给我看下菜单。", tip: "please 放句尾更礼貌" },
            { text: "This dish is delicious, thank you.", cn: "这道菜很美味，谢谢。", tip: "delicious 重音在 /ˈlɪʃ/ 处" }
          ]
        }
      ]
    },
    {
      id: "en-b1", lang: "en", langName: "英语", level: "B1", levelName: "进阶级",
      title: "英语 B1 · 观点与表达", emoji: "🇬🇧", color: "#3b82f6",
      description: "表达观点、描述经历、参与话题讨论。",
      units: [
        {
          id: "en-b1-u1", title: "第1单元 · 谈论经历",
          word: [
            { word: "experience", roman: "ɪkˈspɪəriəns", meaning: "经历；经验", example: "It was a great experience.", exampleCn: "那是一次很棒的经历。" },
            { word: "travel", roman: "ˈtrævl", meaning: "旅行", example: "I love to travel around the world.", exampleCn: "我喜欢环游世界。" },
            { word: "already", roman: "ɔːlˈredi", meaning: "已经", example: "I have already finished.", exampleCn: "我已经完成了。" },
            { word: "never", roman: "ˈnevə", meaning: "从不", example: "I have never been to Japan.", exampleCn: "我从没去过日本。" },
            { word: "memory", roman: "ˈmeməri", meaning: "记忆", example: "It is a sweet memory.", exampleCn: "这是一段甜蜜的回忆。" }
          ],
          grammar: [
            { q: "I ___ never ___ to Japan.", options: ["have / been", "has / gone", "did / be"], answer: 0, explain: "现在完成时 have been to 表示去过某地。" },
            { q: "She has already ___ her homework.", options: ["finish", "finishing", "finished"], answer: 2, explain: "现在完成时 has + 过去分词。" },
            { q: "This is the best film I have ___ seen.", options: ["ever", "never", "already"], answer: 0, explain: "ever 用于现在完成时，表“曾经”。" }
          ],
          listen: [
            { audio: "I have already visited Paris twice, but I have never been to London.", cn: "巴黎我已经去过两次了，但伦敦从没去过。", q: "说话人没去过哪里？", options: ["巴黎", "伦敦", "法国"], answer: 1 },
            { audio: "Traveling alone was a scary but amazing experience.", cn: "独自旅行是一次可怕但奇妙的经历。", q: "说话人对独自旅行的感受是？", options: ["完全无聊", "既害怕又惊喜", "非常后悔"], answer: 1 }
          ],
          speak: [
            { text: "I have never been to Japan, but I want to go.", cn: "我从没去过日本，但我想去。", tip: "never 弱读，重心放在 want to go 上" },
            { text: "It was a great experience for me.", cn: "对我来说这是一次很棒的经历。", tip: "experience 重音在第二音节" }
          ]
        }
      ]
    },
    {
      id: "en-b2", lang: "en", langName: "英语", level: "B2", levelName: "流利级",
      title: "英语 B2 · 职场与思辨", emoji: "🇬🇧", color: "#3b82f6",
      description: "职场会议、商务邮件与复杂话题讨论。",
      units: [
        {
          id: "en-b2-u1", title: "第1单元 · 商务会议",
          word: [
            { word: "agenda", roman: "əˈdʒendə", meaning: "议程", example: "Let's review the agenda.", exampleCn: "我们过一下议程。" },
            { word: "proposal", roman: "prəˈpəʊzl", meaning: "提案", example: "I support this proposal.", exampleCn: "我支持这项提案。" },
            { word: "deadline", roman: "ˈdedlaɪn", meaning: "截止日期", example: "The deadline is Friday.", exampleCn: "截止日期是周五。" },
            { word: "feedback", roman: "ˈfiːdbæk", meaning: "反馈", example: "Thank you for your feedback.", exampleCn: "感谢你的反馈。" },
            { word: "strategy", roman: "ˈstrætədʒi", meaning: "策略", example: "We need a new strategy.", exampleCn: "我们需要新策略。" }
          ],
          grammar: [
            { q: "If I ___ you, I would accept the offer.", options: ["am", "were", "will be"], answer: 1, explain: "虚拟语气，与现在事实相反，be 动词用 were。" },
            { q: "The proposal ___ by the board tomorrow.", options: ["will discuss", "will be discussed", "discusses"], answer: 1, explain: "一般将来时的被动语态。" },
            { q: "I look forward ___ from you.", options: ["hear", "to hearing", "to hear"], answer: 1, explain: "look forward to + doing sth. 固定搭配。" }
          ],
          listen: [
            { audio: "Let's move on to the next item on the agenda. We need to discuss the deadline.", cn: "我们进入议程下一项。需要讨论截止日期。", q: "接下来要讨论什么？", options: ["预算", "截止日期", "招聘"], answer: 1 },
            { audio: "I'd like to thank everyone for your valuable feedback on this proposal.", cn: "我想感谢大家对这项提案的宝贵反馈。", q: "说话人在感谢什么？", options: ["出席会议", "对提案的反馈", "加班"], answer: 1 }
          ],
          speak: [
            { text: "I support this proposal. Let's move forward.", cn: "我支持这项提案。我们推进吧。", tip: "move forward 连读自然" },
            { text: "Thank you for your valuable feedback.", cn: "感谢你宝贵的反馈。", tip: "valuable 不要读成 /ˈvæljuəbl/ 之外的音" }
          ]
        }
      ]
    },

    // ================= 日语 =================
    {
      id: "ja-a1", lang: "ja", langName: "日语", level: "A1", levelName: "入门级",
      title: "日语 A1 · 五十音与问候", emoji: "🇯🇵", color: "#f43f5e",
      description: "掌握五十音、基础问候语与自我介绍。",
      units: [
        {
          id: "ja-a1-u1", title: "第1单元 · 问候与自我介绍",
          word: [
            { word: "こんにちは", roman: "konnichiwa", meaning: "你好（白天）", example: "こんにちは、はじめまして。", exampleCn: "你好，初次见面。" },
            { word: "ありがとう", roman: "arigatou", meaning: "谢谢", example: "ありがとうございます。", exampleCn: "非常感谢。" },
            { word: "はじめまして", roman: "hajimemashite", meaning: "初次见面", example: "はじめまして、よろしく。", exampleCn: "初次见面，请多关照。" },
            { word: "すみません", roman: "sumimasen", meaning: "对不起 / 打扰一下", example: "すみません、駅はどこですか。", exampleCn: "打扰一下，车站在哪？" },
            { word: "さようなら", roman: "sayounara", meaning: "再见", example: "さようなら、また明日。", exampleCn: "再见，明天见。" }
          ],
          grammar: [
            { q: "わたし___学生です。（我是学生）", options: ["は", "を", "に"], answer: 0, explain: "は 是提示主题的助词，读作 wa。" },
            { q: "これ___本です。（这是书）", options: ["も", "は", "の"], answer: 1, explain: "これ 作主题时后面加 は。" },
            { q: "— あなたは学生ですか。 — はい、学生___。", options: ["です", "ですか", "じゃないです"], answer: 0, explain: "肯定回答用 はい、〜です。" }
          ],
          listen: [
            { audio: "はじめまして。山田と申します。よろしくお願いします。", cn: "初次见面。我姓山田。请多关照。", q: "说话人姓什么？", options: ["田中", "山田", "佐藤"], answer: 1 },
            { audio: "すみません、この本はいくらですか。", cn: "打扰一下，这本书多少钱？", q: "说话人在做什么？", options: ["问路", "问价格", "借书"], answer: 1 }
          ],
          speak: [
            { text: "はじめまして、よろしくお願いします。", cn: "初次见面，请多关照。", tip: "はじめまして 的长音不要拖太长" },
            { text: "こんにちは、山田と申します。", cn: "你好，我姓山田。", tip: "と申します 是谦逊说法" }
          ]
        }
      ]
    },
    {
      id: "ja-a2", lang: "ja", langName: "日语", level: "A2", levelName: "进阶级",
      title: "日语 A2 · 日常会话", emoji: "🇯🇵", color: "#f43f5e",
      description: "购物、餐饮、交通等生活场景表达。",
      units: [
        {
          id: "ja-a2-u1", title: "第1单元 · 购物与点餐",
          word: [
            { word: "いくら", roman: "ikura", meaning: "多少钱", example: "これはいくらですか。", exampleCn: "这个多少钱？" },
            { word: "ください", roman: "kudasai", meaning: "请给我", example: "コーヒーをください。", exampleCn: "请给我咖啡。" },
            { word: "おすすめ", roman: "osusume", meaning: "推荐", example: "おすすめは何ですか。", exampleCn: "有什么推荐？" },
            { word: "ちょうだい", roman: "choudai", meaning: "给我（口语）", example: "水をちょうだい。", exampleCn: "给我水。" },
            { word: "つりせん", roman: "turisen", meaning: "找零", example: "つり銭をお忘れなく。", exampleCn: "请别忘记找零。" }
          ],
          grammar: [
            { q: "コーヒー___ください。（请给我咖啡）", options: ["を", "は", "が"], answer: 0, explain: "を 是他动词的宾语助词。" },
            { q: "これ___ください。（请给我这个）", options: ["を", "の", "に"], answer: 0, explain: "これ 是宾语，用 を 连接ください。" },
            { q: "田中さん___先生です。（田中是老师）", options: ["は", "を", "で"], answer: 0, explain: "人称作主题用 は。" }
          ],
          listen: [
            { audio: "すみません、おすすめのランチをください。", cn: "打扰一下，请给我推荐的午餐。", q: "说话人想要什么？", options: ["咖啡", "推荐午餐", "啤酒"], answer: 1 },
            { audio: "これは千円です。千円お預かりします。", cn: "这个一千日元。收您一千日元。", q: "商品价格是多少？", options: ["一百日元", "一千日元", "一万日元"], answer: 1 }
          ],
          speak: [
            { text: "すみません、おすすめは何ですか。", cn: "打扰一下，有什么推荐？", tip: "おすすめ 的 お 是敬语前缀" },
            { text: "これをください。", cn: "请给我这个。", tip: "ください 语调上扬表示请求" }
          ]
        }
      ]
    },
    {
      id: "ja-b1", lang: "ja", langName: "日语", level: "B1", levelName: "进阶级",
      title: "日语 B1 · 观点与日常讨论", emoji: "🇯🇵", color: "#f43f5e",
      description: "表达喜好、比较与日常意见交换。",
      units: [
        {
          id: "ja-b1-u1", title: "第1单元 · 喜欢与比较",
          word: [
            { word: "すき", roman: "suki", meaning: "喜欢", example: "日本食が好きです。", exampleCn: "我喜欢日本料理。" },
            { word: "きらい", roman: "kirai", meaning: "讨厌", example: "納豆は嫌いです。", exampleCn: "我讨厌纳豆。" },
            { word: "ひかく", roman: "hikaku", meaning: "比较", example: "ふたつを比べてみましょう。", exampleCn: "我们比较一下这两个吧。" },
            { word: "ぜんぜん", roman: "zenzen", meaning: "完全（后接否定）", example: "ぜんぜんわかりません。", exampleCn: "我完全不懂。" },
            { word: "だいじょうぶ", roman: "daijoubu", meaning: "没关系", example: "だいじょうぶですか。", exampleCn: "你没事吧？" }
          ],
          grammar: [
            { q: "寿司___刺身より好きです。（比起生鱼片更喜欢寿司）", options: ["が", "は", "を"], answer: 0, explain: "好き 是形容动词，对象用 が。" },
            { q: "東京は京都___にぎやかです。（东京比京都热闹）", options: ["より", "と", "で"], answer: 0, explain: "比较级用 より 表示“比”。" },
            { q: "納豆はぜんぜん___。", options: ["食べます", "食べません", "食べたいです"], answer: 1, explain: "ぜんぜん 后必须接否定。" }
          ],
          listen: [
            { audio: "私は寿司より刺身のほうが好きです。", cn: "比起寿司，我更喜欢生鱼片。", q: "说话人更喜欢什么？", options: ["寿司", "生鱼片", "两者一样"], answer: 1 },
            { audio: "納豆は嫌いですが、味噌汁は大好きです。", cn: "我讨厌纳豆，但非常喜欢味噌汤。", q: "说话人喜欢什么？", options: ["纳豆", "味噌汤", "两者都讨厌"], answer: 1 }
          ],
          speak: [
            { text: "私は寿司より刺身のほうが好きです。", cn: "比起寿司我更喜欢生鱼片。", tip: "ほうが 表示比较偏好" },
            { text: "納豆はぜんぜん食べられません。", cn: "我完全吃不了纳豆。", tip: "ぜんぜん 后接否定是关键" }
          ]
        }
      ]
    },
    {
      id: "ja-b2", lang: "ja", langName: "日语", level: "B2", levelName: "流利级",
      title: "日语 B2 · 商务与敬语", emoji: "🇯🇵", color: "#f43f5e",
      description: "敬语使用、商务邮件与职场应对。",
      units: [
        {
          id: "ja-b2-u1", title: "第1单元 · 敬语基础",
          word: [
            { word: "おつかれさま", roman: "otsukaresama", meaning: "辛苦了", example: "お疲れ様でした。", exampleCn: "辛苦了。" },
            { word: "おせわになる", roman: "osewa ni naru", meaning: "承蒙关照", example: "いつもお世話になっております。", exampleCn: "平日承蒙关照。" },
            { word: "しつれいします", roman: "shitsurei shimasu", meaning: "告辞了 / 失礼了", example: "お先に失礼します。", exampleCn: "我先告辞了。" },
            { word: "まっております", roman: "matte orimasu", meaning: "等候（自谦）", example: "少々お待ちください。", exampleCn: "请稍等。" },
            { word: "もうしあげる", roman: "moushi ageru", meaning: "说（自谦）", example: "恐れながら申し上げます。", exampleCn: "冒昧地说。" }
          ],
          grammar: [
            { q: "いつもお世話___おります。", options: ["になって", "になり", "なって"], answer: 0, explain: "お世話になっております 是商务固定寒暄。" },
            { q: "少々お待ち___ください。", options: ["になって", "いたして", "になり"], answer: 0, explain: "お待ちになる 是尊他语，表“您等”。" },
            { q: "お先に___します。", options: ["失礼", "失礼に", "失礼の"], answer: 0, explain: "失礼します 是固定搭配，不用助词。" }
          ],
          listen: [
            { audio: "お疲れ様でした。お先に失礼します。", cn: "辛苦了。我先告辞了。", q: "说话人在什么场合说这句话？", options: ["早上到公司", "下班离开时", "打电话时"], answer: 1 },
            { audio: "いつもお世話になっております。田中でございます。", cn: "平日承蒙关照。我是田中。", q: "这通常出现在什么场景？", options: ["朋友聊天", "商务电话开场", "餐厅点餐"], answer: 1 }
          ],
          speak: [
            { text: "お疲れ様でした。お先に失礼します。", cn: "辛苦了。我先告辞了。", tip: "下班时的标准寒暄" },
            { text: "いつもお世話になっております。", cn: "平日承蒙关照。", tip: "商务邮件与电话的开场白" }
          ]
        }
      ]
    },

    // ================= 韩语 =================
    {
      id: "ko-a1", lang: "ko", langName: "韩语", level: "A1", levelName: "入门级",
      title: "韩语 A1 · 韩字与问候", emoji: "🇰🇷", color: "#8b5cf6",
      description: "认读韩文字母，掌握问候与基础表达。",
      units: [
        {
          id: "ko-a1-u1", title: "第1单元 · 问候与自我介绍",
          word: [
            { word: "안녕하세요", roman: "annyeonghaseyo", meaning: "你好", example: "안녕하세요! 만나서 반갑습니다.", exampleCn: "你好！见到你很高兴。" },
            { word: "감사합니다", roman: "gamsahamnida", meaning: "谢谢", example: "감사합니다!", exampleCn: "谢谢！" },
            { word: "만나다", roman: "mannada", meaning: "见面", example: "만나서 반갑습니다.", exampleCn: "见到你很高兴。" },
            { word: "이름", roman: "ireum", meaning: "名字", example: "이름이 뭐예요?", exampleCn: "你叫什么名字？" },
            { word: "죄송합니다", roman: "joesonghamnida", meaning: "对不起", example: "죄송합니다, 늦었어요.", exampleCn: "对不起，我迟到了。" }
          ],
          grammar: [
            { q: "저___ 학생이에요.（我是学生）", options: ["는", "은", "를"], answer: 0, explain: "저 以元音结尾，主题助词用 는。" },
            { q: "이것___ 뭐예요?（这是什么？）", options: ["은", "가", "를"], answer: 1, explain: "이것 以辅音结束，加 이 表示主语。" },
            { q: "— 이름이 뭐예요? — 저___ 김민수예요.", options: ["는", "을", "에"], answer: 0, explain: "自我介绍主题用 는/은。" }
          ],
          listen: [
            { audio: "안녕하세요! 만나서 반갑습니다. 저는 김민수예요.", cn: "你好！见到你很高兴。我是金敏秀。", q: "说话人叫什么？", options: ["金敏秀", "李智恩", "朴智星"], answer: 0 },
            { audio: "죄송합니다, 늦었어요.", cn: "对不起，我迟到了。", q: "说话人在表达什么？", options: ["感谢", "道歉", "告别"], answer: 1 }
          ],
          speak: [
            { text: "안녕하세요, 만나서 반갑습니다.", cn: "你好，见到你很高兴。", tip: "반갑습니다 的 ㅂ 音要清晰" },
            { text: "저는 김민수예요.", cn: "我是金敏秀。", tip: "예요 是礼貌非格式体" }
          ]
        }
      ]
    },
    {
      id: "ko-a2", lang: "ko", langName: "韩语", level: "A2", levelName: "进阶级",
      title: "韩语 A2 · 日常出行", emoji: "🇰🇷", color: "#8b5cf6",
      description: "问路、购物、点餐等实用场景。",
      units: [
        {
          id: "ko-a2-u1", title: "第1单元 · 问路与点餐",
          word: [
            { word: "어디", roman: "eodi", meaning: "哪里", example: "화장실이 어디예요?", exampleCn: "洗手间在哪？" },
            { word: "얼마", roman: "eolma", meaning: "多少", example: "이거 얼마예요?", exampleCn: "这个多少钱？" },
            { word: "주문하다", roman: "jumunhada", meaning: "点餐", example: "주문하시겠어요?", exampleCn: "要点餐吗？" },
            { word: "추천", roman: "chucheon", meaning: "推荐", example: "추천해 주세요.", exampleCn: "请推荐一下。" },
            { word: "계산", roman: "gyesan", meaning: "结账", example: "계산해 주세요.", exampleCn: "请结账。" }
          ],
          grammar: [
            { q: "화장실___ 어디예요?（洗手间在哪？）", options: ["이", "를", "에"], answer: 0, explain: "화장실 以辅音结束，主语助词用 이。" },
            { q: "이거___ 주세요.（请给我这个）", options: ["을", "를", "이"], answer: 1, explain: "이거 以元音结束，宾格助词用 를。" },
            { q: "추천___ 주세요.（请推荐）", options: ["을", "이", "를"], answer: 0, explain: "추천 以辅音结束，宾格用 을。" }
          ],
          listen: [
            { audio: "이거 얼마예요? 주문하시겠어요?", cn: "这个多少钱？要点餐吗？", q: "说话人在什么场景？", options: ["商店", "餐厅", "地铁站"], answer: 1 },
            { audio: "추천해 주세요. 김치찌개가 맛있어요.", cn: "请推荐。泡菜汤很好吃。", q: "店员推荐什么？", options: ["泡菜汤", "烤肉", "拌饭"], answer: 0 }
          ],
          speak: [
            { text: "이거 얼마예요?", cn: "这个多少钱？", tip: "얼마 是购物必备" },
            { text: "추천해 주세요. 계산해 주세요.", cn: "请推荐。请结账。", tip: "주세요 表请求" }
          ]
        }
      ]
    },
    {
      id: "ko-b1", lang: "ko", langName: "韩语", level: "B1", levelName: "进阶级",
      title: "韩语 B1 · 兴趣与计划", emoji: "🇰🇷", color: "#8b5cf6",
      description: "谈论兴趣爱好与未来计划。",
      units: [
        {
          id: "ko-b1-u1", title: "第1单元 · 兴趣与计划",
          word: [
            { word: "취미", roman: "chwimi", meaning: "爱好", example: "취미가 뭐예요?", exampleCn: "你的爱好是什么？" },
            { word: "영화", roman: "yeonghwa", meaning: "电影", example: "영화를 봐요.", exampleCn: "看电影。" },
            { word: "약속", roman: "yaksok", meaning: "约定", example: "약속이 있어요.", exampleCn: "有约定。" },
            { word: "내일", roman: "naeil", meaning: "明天", example: "내일 만나요.", exampleCn: "明天见。" },
            { word: "재미있다", roman: "jaemiitda", meaning: "有趣", example: "정말 재미있어요!", exampleCn: "真有趣！" }
          ],
          grammar: [
            { q: "취미___ 뭐예요?（你的爱好是什么？）", options: ["가", "를", "는"], answer: 0, explain: "취미 以辅音结束，主语用 이。" },
            { q: "내일___ 만나요.（明天见）", options: ["에", "를", "가"], answer: 0, explain: "时间名词后加 에 表示时间点。" },
            { q: "영화___ 봐요.（看电影）", options: ["를", "이", "에"], answer: 0, explain: "보다 是他动词，宾语用 를/을。" }
          ],
          listen: [
            { audio: "취미가 뭐예요? 저는 영화 보는 것을 좋아해요.", cn: "你的爱好是什么？我喜欢看电影。", q: "说话人的爱好是什么？", options: ["看电影", "读书", "运动"], answer: 0 },
            { audio: "내일 약속이 있어서 못 가요.", cn: "明天有约定，所以去不了。", q: "说话人为什么去不了？", options: ["生病", "有约定", "不想去"], answer: 1 }
          ],
          speak: [
            { text: "취미가 뭐예요? 저는 영화를 좋아해요.", cn: "你的爱好是什么？我喜欢看电影。", tip: "좋아해요 后轻轻带过即可" },
            { text: "내일 약속이 있어서 못 가요.", cn: "明天有约定，所以去不了。", tip: "못 가요 表客观不能" }
          ]
        }
      ]
    },
    {
      id: "ko-b2", lang: "ko", langName: "韩语", level: "B2", levelName: "流利级",
      title: "韩语 B2 · 观点与商务", emoji: "🇰🇷", color: "#8b5cf6",
      description: "表达观点、职场面试与正式讨论。",
      units: [
        {
          id: "ko-b2-u1", title: "第1单元 · 观点表达",
          word: [
            { word: "생각", roman: "saengak", meaning: "想法", example: "어떻게 생각해요?", exampleCn: "你怎么看？" },
            { word: "의견", roman: "uigyeon", meaning: "意见", example: "의견을 말씀해 주세요.", exampleCn: "请说说你的意见。" },
            { word: "동의", roman: "dongui", meaning: "同意", example: "동의합니다.", exampleCn: "我同意。" },
            { word: "반대", roman: "bandae", meaning: "反对", example: "반대합니다.", exampleCn: "我反对。" },
            { word: "경험", roman: "gyeongheom", meaning: "经验", example: "풍부한 경험이 있어요.", exampleCn: "有丰富的经验。" }
          ],
          grammar: [
            { q: "어떻게 생각___?（你怎么看？）", options: ["해요", "이에요", "예요"], answer: 0, explain: "생각하다 是动词，词干后加 해요。" },
            { q: "저___ 그 의견에 동의해요.（我同意那个意见）", options: ["는", "를", "을"], answer: 0, explain: "저 是主题，用 는。" },
            { q: "경험이___ 있어서 자신 있어요.", options: ["많아", "많은", "많이"], answer: 1, explain: "形容词冠形词形：많은 경험。" }
          ],
          listen: [
            { audio: "어떻게 생각해요? 저는 그 의견에 동의합니다.", cn: "你怎么看？我同意那个意见。", q: "说话人的态度是？", options: ["同意", "反对", "中立"], answer: 0 },
            { audio: "풍부한 경험이 있어서 이 일을 잘할 수 있어요.", cn: "因为经验丰富，所以能做好这件事。", q: "说话人为什么有信心？", options: ["经验丰富", "很年轻", "有人帮助"], answer: 0 }
          ],
          speak: [
            { text: "어떻게 생각해요? 저는 동의합니다.", cn: "你怎么看？我同意。", tip: "동의합니다 是正式语体" },
            { text: "경험이 많아서 자신 있어요.", cn: "经验丰富所以有信心。", tip: "자신 있어요 表自信" }
          ]
        }
      ]
    }
  ],

  achievements: [
    { id: "first-word", icon: "🌱", name: "初出茅庐", desc: "完成第一个单词", condition: { type: "words", value: 1 } },
    { id: "word-10", icon: "📖", name: "词汇积累", desc: "累计学习 10 个单词", condition: { type: "words", value: 10 } },
    { id: "word-50", icon: "📚", name: "词汇达人", desc: "累计学习 50 个单词", condition: { type: "words", value: 50 } },
    { id: "grammar-5", icon: "✏️", name: "语法新手", desc: "完成 5 道语法题", condition: { type: "grammar", value: 5 } },
    { id: "listen-5", icon: "🎧", name: "倾听者", desc: "完成 5 次听力训练", condition: { type: "listen", value: 5 } },
    { id: "speak-3", icon: "🗣️", name: "开口说", desc: "完成 3 次口语跟读", condition: { type: "speak", value: 3 } },
    { id: "streak-3", icon: "🔥", name: "连续学习", desc: "连续学习 3 天", condition: { type: "streak", value: 3 } },
    { id: "level-a1", icon: "🎓", name: "语言入门", desc: "完成任意一门语言的 A1 课程", condition: { type: "level_done", value: "A1" } },
    { id: "polyglot", icon: "🌍", name: "多语行者", desc: "同时学习 2 门以上语言", condition: { type: "languages", value: 2 } }
  ]
};
