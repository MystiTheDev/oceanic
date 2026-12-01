package io.github.mystithedev.oceanic

import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.view.Gravity
import android.view.ViewGroup
import android.webkit.JavascriptInterface
import android.webkit.WebView
import android.widget.Button
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.TextView
import androidx.activity.enableEdgeToEdge
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat

class MainActivity : TauriActivity() {
  private val handler = Handler(Looper.getMainLooper())
  private var ready = false
  private var webView: WebView? = null
  private var diag: FrameLayout? = null

  override fun onCreate(savedInstanceState: Bundle?) {
    enableEdgeToEdge()
    super.onCreate(savedInstanceState)
    // Edge-to-edge stops the keyboard from resizing the page, so the editor
    // toolbar ended up under it. Shrink the content by the keyboard's height.
    val content = findViewById<android.view.View>(android.R.id.content)
    ViewCompat.setOnApplyWindowInsetsListener(content) { view, insets ->
      val ime = insets.getInsets(WindowInsetsCompat.Type.ime())
      view.setPadding(0, 0, 0, ime.bottom)
      insets
    }
    armWatchdog()
  }

  // If the page never renders, replace the black WebView with a readable
  // diagnostic (WebView version + retry) so the failure can be reported.
  private fun armWatchdog() {
    handler.postDelayed({ if (!ready && diag == null && !isFinishing) showDiagnostic() }, 8000)
  }

  override fun onWebViewCreate(webView: WebView) {
    // The WebView paints white until the page loads; match the splash's night colour.
    webView.setBackgroundColor(0xFF020A18.toInt())
    this.webView = webView
    webView.addJavascriptInterface(DiagBridge(), "OceanicDiag")
  }

  private inner class DiagBridge {
    @JavascriptInterface
    fun ready() {
      ready = true
      handler.post { dismissDiagnostic() }
    }
  }

  private fun dismissDiagnostic() {
    diag?.let { (it.parent as? ViewGroup)?.removeView(it) }
    diag = null
  }

  private fun showDiagnostic() {
    val wv = try {
      packageManager.getPackageInfo("com.google.android.webview", 0).versionName
    } catch (_: Exception) {
      try { packageManager.getPackageInfo("com.android.webview", 0).versionName }
      catch (_: Exception) { "unknown" }
    }
    val app = try { packageManager.getPackageInfo(packageName, 0).versionName }
    catch (_: Exception) { "unknown" }
    val box = FrameLayout(this).apply {
      setBackgroundColor(0xFF020A18.toInt())
      isClickable = true
      layoutParams = ViewGroup.LayoutParams(
        ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT
      )
    }
    val panel = LinearLayout(this).apply {
      orientation = LinearLayout.VERTICAL
      gravity = Gravity.CENTER
      layoutParams = FrameLayout.LayoutParams(
        ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT, Gravity.CENTER
      ).apply { setMargins(48, 0, 48, 0) }
    }
    panel.addView(TextView(this).apply {
      text = "Oceanic could not load the app page.\n\nApp: $app\nAndroid System WebView: $wv\n\n" +
        "If WebView is old or disabled, update it in the Play Store."
      setTextColor(0xFFE6EDF3.toInt())
      textSize = 15f
      gravity = Gravity.CENTER
    })
    panel.addView(Button(this).apply {
      text = "Retry"
      setOnClickListener {
        dismissDiagnostic()
        ready = false
        webView?.reload()
        armWatchdog()
      }
    })
    box.addView(panel)
    (findViewById<android.view.View>(android.R.id.content) as ViewGroup).addView(box)
    diag = box
  }
}
