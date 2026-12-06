package com.openauto.dash.companion

import android.accessibilityservice.AccessibilityService
import android.content.Context
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import android.provider.Settings
import android.view.accessibility.AccessibilityEvent
import android.view.accessibility.AccessibilityNodeInfo
import com.openauto.dash.link.Destination
import com.openauto.dash.link.TrafficText

/**
 * Mirrors Waze search / route preview text on the phone to the head unit's Waze
 * before the driver even taps Start, when enabled in Astra Link. And reads the
 * report popups of Waze and Flitsmeister ("Politie gemeld", "Mobiele flitser
 * 600 m") for the car ([TrafficRelay]); nothing else of any app is read.
 */
class WazeAccessibilityService : AccessibilityService() {

    private val handler = Handler(Looper.getMainLooper())
    private var pendingQuery: String = ""
    private var lastSentQuery: String = ""
    private var readAt = 0L

    override fun onServiceConnected() {
        super.onServiceConnected()
        instance = this
        TrafficRelay.publishStatus(this, force = true)
    }

    override fun onDestroy() {
        if (instance === this) instance = null
        TrafficRelay.publishStatus(this, force = true)
        super.onDestroy()
    }

    private val sendPreview = Runnable {
        val q = pendingQuery.trim()
        if (q.length >= 3 && q != lastSentQuery && CarSyncPrefs.wazeSync(this)) {
            lastSentQuery = q
            LinkServer.send(Destination(label = "PREVIEW:$q", query = q))
        }
    }

    override fun onAccessibilityEvent(event: AccessibilityEvent?) {
        val ev = event ?: return
        val pkg = ev.packageName?.toString() ?: return
        if (!TrafficText.isSource(pkg)) return
        TrafficRelay.markSeen(this, pkg)

        if (ev.eventType == AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED || ev.eventType == AccessibilityEvent.TYPE_WINDOW_CONTENT_CHANGED) {
            readReports(pkg, ev)
        }

        if (pkg != "com.waze" || !CarSyncPrefs.wazeSync(this)) return
        if (ev.eventType == AccessibilityEvent.TYPE_VIEW_TEXT_CHANGED) {
            val txt = ev.text?.joinToString(" ")?.trim().orEmpty()
            if (txt.length >= 3 && !txt.equals("Search", ignoreCase = true) && !txt.equals("Where to?", ignoreCase = true)) {
                pendingQuery = txt
                handler.removeCallbacks(sendPreview)
                handler.postDelayed(sendPreview, 1200L)
            }
        }
    }

    /** The texts on the app's screen, at most twice a second: a report popup among them goes to the car. */
    private fun readReports(pkg: String, ev: AccessibilityEvent) {
        val now = SystemClock.elapsedRealtime()
        if (now - readAt < 500) return
        readAt = now
        val texts = ArrayList<String>()
        ev.text?.forEach { t -> t?.toString()?.trim()?.takeIf { it.isNotEmpty() }?.let(texts::add) }
        val root = runCatching { rootInActiveWindow }.getOrNull()
        if (root != null && root.packageName?.toString() == pkg) runCatching { collect(root, texts, 0) }
        for (t in texts + texts.zipWithNext { a, b -> "$a $b" }) {
            if (TrafficText.read(t, strict = true) != null) {
                TrafficRelay.read(this, pkg, t, strict = true)
                return
            }
        }
    }

    private fun collect(node: AccessibilityNodeInfo, into: MutableList<String>, depth: Int) {
        if (depth > 30 || into.size > 120 || !node.isVisibleToUser) return
        node.text?.toString()?.trim()?.takeIf { it.isNotEmpty() }?.let(into::add)
        node.contentDescription?.toString()?.trim()?.takeIf { it.isNotEmpty() }?.let(into::add)
        for (i in 0 until node.childCount) node.getChild(i)?.let { collect(it, into, depth + 1) }
    }

    override fun onInterrupt() {
        handler.removeCallbacks(sendPreview)
    }

    companion object {
        @Volatile
        var instance: WazeAccessibilityService? = null
            private set

        fun isEnabled(context: Context): Boolean {
            if (instance != null) return true
            val enabled = runCatching {
                Settings.Secure.getString(context.contentResolver, Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES)
            }.getOrNull().orEmpty()
            return "${context.packageName}/" in enabled
        }
    }
}
