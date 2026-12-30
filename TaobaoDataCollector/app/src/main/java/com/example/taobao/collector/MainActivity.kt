package com.example.taobao.collector

import android.content.Intent
import android.os.Bundle
import android.provider.Settings
import android.widget.Button
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import org.json.JSONObject
import java.io.File
import java.io.FileWriter

class MainActivity : AppCompatActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        val btnOpenAccessibility = findViewById<Button>(R.id.btn_open_accessibility)
        val btnExport = findViewById<Button>(R.id.btn_export)
        val tvStatus = findViewById<TextView>(R.id.tv_status)

        // 跳转到系统无障碍设置
        btnOpenAccessibility.setOnClickListener {
            startActivity(Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS))
        }

        // 把采集到的 JSONL 导出为 CSV
        btnExport.setOnClickListener {
            exportCsv(tvStatus)
        }

        refreshStatus(tvStatus)
    }

    override fun onResume() {
        super.onResume()
        findViewById<TextView>(R.id.tv_status)?.let { refreshStatus(it) }
    }

    private fun refreshStatus(tv: TextView) {
        val f = TaobaoAccessibilityService.OUTPUT_FILE
        val count = if (f.exists()) f.readLines().size else 0
        tv.text = "已采集 $count 条\n输出文件: ${f.absolutePath}"
    }

    private fun exportCsv(tv: TextView) {
        val src = TaobaoAccessibilityService.OUTPUT_FILE
        if (!src.exists()) {
            tv.text = "还没有数据可导出"
            return
        }
        val csv = File(TaobaoAccessibilityService.OUTPUT_DIR, "items.csv")
        FileWriter(csv).use { w ->
            w.append("标题,到手价,原价,已售,收藏数,店铺,采集时间\n")
            src.readLines().forEach { line ->
                if (line.isBlank()) return@forEach
                val o = JSONObject(line)
                w.append("\"${o.optString("title").replace("\"", "\"\"")}\",")
                w.append("${o.optString("price")},")
                w.append("${o.optString("originalPrice")},")
                w.append("${o.optString("sold")},")
                w.append("${o.optString("favoriteCount")},")
                w.append("\"${o.optString("shop").replace("\"", "\"\"")}\",")
                w.append("${o.optString("collectedAt")}\n")
            }
        }
        tv.text = "已导出 CSV: ${csv.absolutePath}"
    }
}
