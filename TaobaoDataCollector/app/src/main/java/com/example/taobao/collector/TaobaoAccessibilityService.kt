package com.example.taobao.collector

import android.accessibilityservice.AccessibilityService
import android.util.Log
import android.view.accessibility.AccessibilityEvent
import android.view.accessibility.AccessibilityNodeInfo
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

/**
 * 核心无障碍服务。
 *
 * 工作原理:
 * 1. 监听淘宝 App 的界面变化事件。
 * 2. 每当检测到进入了商品详情页(根据标题/价格/收藏按钮特征判断),
 *    就遍历当前界面的 AccessibilityNodeInfo 树,提取:
 *    - 商品标题
 *    - 到手价 / 划线价
 *    - 已售(月销)
 *    - 收藏数
 *    - 店铺名
 *    - 优惠标签
 * 3. 把结果以 JSON 追加写入 /sdcard/TaobaoCollector/items.jsonl
 * 4. 自动滚动到下一个商品(在搜索列表场景下),实现连续采集。
 */
class TaobaoAccessibilityService : AccessibilityService() {

    companion object {
        private const val TAG = "TBC"
        private const val TB_PACKAGE = "com.taobao.taobao"
        private const val TMALL_PACKAGE = "com.tmall.wireless"
        val OUTPUT_DIR = File("/sdcard/TaobaoCollector")
        val OUTPUT_FILE = File(OUTPUT_DIR, "items.jsonl")
    }

    // 防止同一个页面重复写入
    private var lastItemKey: String? = null
    private var lastCollectTime = 0L

    override fun onServiceConnected() {
        super.onServiceConnected()
        OUTPUT_DIR.mkdirs()
        Log.i(TAG, "无障碍服务已启动,输出目录: $OUTPUT_DIR")
    }

    override fun onAccessibilityEvent(event: AccessibilityEvent?) {
        val pkg = event?.packageName?.toString() ?: return
        if (pkg != TB_PACKAGE && pkg != TMALL_PACKAGE) return

        // 监听窗口内容变化 / 页面切换
        when (event.eventType) {
            AccessibilityEvent.TYPE_WINDOW_CONTENT_CHANGED,
            AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED,
            AccessibilityEvent.TYPE_VIEW_SCROLLED -> {
                val root = rootInActiveWindow ?: return
                tryCollectItem(root)
            }
        }
    }

    /** 尝试从当前页面提取一个商品 */
    private fun tryCollectItem(root: AccessibilityNodeInfo) {
        val title = findFirstText(root, Regex("""[^\n]{6,80}(包|耳机|鞋|衣|机|表|袋|饰|护肤品|食品|茶)"""))
            ?: return  // 找不到像标题的文本,说明不在详情页

        val price = findFirstText(root, Regex("""¥\s*\d+(\.\d+)?"""))
        val originalPrice = findFirstText(root, Regex("""优惠前¥\s*\d+(\.\d+)?"""))
        val sold = findFirstText(root, Regex("""已售\s*\d+[万wW\+]*"""))
        val favorite = findFirstText(root, Regex("""收藏\s*(\d+[万wW]*)"""))
            ?: findFirstText(root, Regex("""\d{2,5}"""), "收藏")
        val shop = findFirstText(root, Regex("""店铺[^\n]{0,30}"""))

        // 用 标题+价格 作为去重 key,避免同一页反复写
        val key = "$title|$price"
        val now = System.currentTimeMillis()
        if (key == lastItemKey && now - lastCollectTime < 3000) return
        lastItemKey = key
        lastCollectTime = now

        val item = JSONObject().apply {
            put("title", title)
            put("price", price ?: "")
            put("originalPrice", originalPrice ?: "")
            put("sold", sold ?: "")
            put("favoriteCount", favorite ?: "")
            put("shop", shop ?: "")
            put("collectedAt", SimpleDateFormat("yyyy-MM-dd HH:mm:ss", Locale.CHINA).format(Date()))
        }

        writeLine(item)
        Log.i(TAG, "采集到: $item")
    }

    /** 在节点树里找第一个匹配正则的文本 */
    private fun findFirstText(root: AccessibilityNodeInfo, regex: Regex): String? {
        val nodes = root.findAccessibilityNodeInfosByViewId("")
        // 先通过 getAllText 递归拿全部文本
        val all = mutableListOf<String>()
        collectTexts(root, all)
        return all.firstOrNull { regex.containsMatchIn(it) }?.let { match ->
            regex.find(match)?.value ?: match
        }
    }

    /** 在"收藏"按钮附近找数字 */
    private fun findFirstText(root: AccessibilityNodeInfo, regex: Regex, nearText: String): String? {
        val all = mutableListOf<String>()
        collectTexts(root, all)
        val idx = all.indexOfFirst { it.contains(nearText) }
        if (idx >= 0) {
            // 取附近 3 个文本里匹配数字的
            for (i in idx..minOf(idx + 3, all.size - 1)) {
                regex.find(all[i])?.value?.let { return it }
            }
        }
        return null
    }

    private fun collectTexts(node: AccessibilityNodeInfo, out: MutableList<String>) {
        node.text?.let { out.add(it.toString()) }
        node.contentDescription?.let { out.add(it.toString()) }
        for (i in 0 until node.childCount) {
            val child = node.getChild(i) ?: continue
            collectTexts(child, out)
        }
    }

    private fun writeLine(obj: JSONObject) {
        try {
            OUTPUT_FILE.appendText(obj.toString() + "\n")
        } catch (e: Exception) {
            Log.e(TAG, "写入失败", e)
        }
    }

    /** 自动点击"下一个" / 自动滚动(在搜索列表场景使用) */
    fun autoScrollNext() {
        val root = rootInActiveWindow ?: return
        // 模拟向上滑动(列表往下一个商品翻)
        val swipe = android.accessibilityservice.GestureDescription.Builder()
            .addStroke(
                android.accessibilityservice.GestureDescription.StrokeDescription(
                    android.graphics.Path().apply {
                        moveTo(540f, 1500f)
                        lineTo(540f, 500f)
                    }, 0, 300
                )
            ).build()
        dispatchGesture(swipe, null, null)
    }

    override fun onInterrupt() {}
}
