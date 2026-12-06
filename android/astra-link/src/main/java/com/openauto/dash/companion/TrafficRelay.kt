package com.openauto.dash.companion

import android.Manifest
import android.accessibilityservice.AccessibilityService
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.location.Location
import android.location.LocationManager
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import android.util.Log
import androidx.core.content.ContextCompat
import com.openauto.dash.link.TrafficReport
import com.openauto.dash.link.TrafficStatus
import com.openauto.dash.link.TrafficText
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

/**
 * Flitsmeister's and Waze's reports on this phone, sent to the car: what
 * their notification or their screen says ([TrafficText] reads it), with
 * where the phone is and where it heads, so the car fuses them (Flitsmeister
 * leads cameras, Waze leads general road data) and eliminates duplicates.
 * Also tracks live background status and auto-starts missing traffic apps
 * when connected to the car.
 */
object TrafficRelay {
    private const val TAG = "TrafficRelay"
    private const val SAME_MS = 25_000L
    private const val ACTIVE_MS = 4 * 60_000L
    private const val AUTO_LAUNCH_COOLDOWN_MS = 5 * 60_000L
    private const val WAZE_PKG = "com.waze"
    private val FLITS_PKGS = listOf("nl.flitsmeister", "nl.flitsmeister.beta")

    private val handler = Handler(Looper.getMainLooper())
    private val recentByGroup = HashMap<String, Long>()
    private val seenAtByPkg = HashMap<String, Long>()
    private var lastAutoLaunchAt = 0L
    private var lastPublished: TrafficStatus? = null
    private var lastPublishedAt = 0L

    private val _status = MutableStateFlow(TrafficStatus())
    val status: StateFlow<TrafficStatus> = _status.asStateFlow()

    @Synchronized
    fun read(
        context: Context,
        packageName: String,
        text: String,
        strict: Boolean,
        reportKey: String = "",
        canConfirm: Boolean = false
    ) {
        if (!TrafficText.isSource(packageName)) return
        markSeenInternal(packageName)
        val hit = TrafficText.read(text, strict) ?: return
        val now = SystemClock.elapsedRealtime()
        recentByGroup.entries.removeIf { now - it.value >= SAME_MS }
        val key = "$packageName/${hit.kind.group.name}"
        val prev = recentByGroup[key]
        if (prev != null && now - prev < SAME_MS) return
        recentByGroup[key] = now
        val at = PhoneGpsShare.last ?: lastKnown(context)
        val bearing = at?.takeIf { it.hasBearing() }?.bearing
        val (mergedSource, mergedKind) = HeadlessTrafficEngine.mergeIncomingReport(
            source = packageName,
            kind = hit.kind,
            text = text,
            lat = at?.latitude,
            lng = at?.longitude,
            bearing = bearing
        )
        Log.i(TAG, "$mergedKind from $mergedSource: $text")
        LinkServer.send(
            TrafficReport(
                source = mergedSource,
                kind = mergedKind.name,
                text = text.take(160),
                distanceM = hit.distanceM,
                lat = at?.latitude,
                lng = at?.longitude,
                bearing = bearing,
                at = System.currentTimeMillis(),
                reportKey = reportKey,
                canConfirm = canConfirm
            )
        )
    }

    /** Relays head-unit "Nog daar / Weg" confirmation to the originating Flitsmeister/Waze notification action if present. */
    fun sendFeedback(reportKey: String, stillThere: Boolean): Boolean {
        if (reportKey.isBlank()) return false
        val ok = PhoneNotificationListener.triggerTrafficAction(reportKey, stillThere)
        Log.i(TAG, "Feedback $reportKey stillThere=$stillThere relayed=$ok")
        return ok
    }

    /** Records that Waze or Flitsmeister just ran in foreground/background (notification or accessibility event). */
    @Synchronized
    fun markSeen(context: Context, packageName: String) {
        if (!TrafficText.isSource(packageName)) return
        markSeenInternal(packageName)
        publishStatus(context)
    }

    private fun markSeenInternal(packageName: String) {
        val canonical = if ("flitsmeister" in packageName.lowercase()) "flitsmeister" else packageName
        seenAtByPkg[canonical] = SystemClock.elapsedRealtime()
    }

    @Synchronized
    fun statusSnapshot(context: Context): TrafficStatus {
        val pm = context.packageManager
        val wazeInstalled = isInstalled(pm, WAZE_PKG)
        val flitsPkg = FLITS_PKGS.firstOrNull { isInstalled(pm, it) }
        val flitsInstalled = flitsPkg != null
        val now = SystemClock.elapsedRealtime()
        val wazeActive = PhoneNotificationListener.hasActivePackage(WAZE_PKG) ||
            (seenAtByPkg[WAZE_PKG]?.let { now - it < ACTIVE_MS } == true)
        val flitsActive = PhoneNotificationListener.hasActivePackage("nl.flitsmeister") ||
            (seenAtByPkg["flitsmeister"]?.let { now - it < ACTIVE_MS } == true)
        val snap = TrafficStatus(
            wazeInstalled = wazeInstalled,
            flitsmeisterInstalled = flitsInstalled,
            wazeActive = wazeActive,
            flitsmeisterActive = flitsActive,
            notificationsGranted = PhoneNotificationListener.granted(context),
            accessibilityOn = WazeAccessibilityService.isEnabled(context),
            autoStartBg = CarSyncPrefs.autoTrafficBg(context)
        )
        _status.value = snap
        return snap
    }

    fun publishStatus(context: Context, force: Boolean = false) {
        val snap = statusSnapshot(context)
        if (LinkServer.state.value !is LinkState.Connected) return
        val now = SystemClock.elapsedRealtime()
        synchronized(this) {
            if (!force && snap == lastPublished && now - lastPublishedAt < 5_000L) return
            lastPublished = snap
            lastPublishedAt = now
        }
        LinkServer.send(snap)
    }

    fun onLinkDisconnected() {
        HeadlessTrafficEngine.stop()
        synchronized(this) {
            lastPublished = null
            lastPublishedAt = 0L
        }
    }

    fun onLinkConnected(context: Context) {
        val app = context.applicationContext
        val snap = statusSnapshot(app)
        Log.i(TAG, "onLinkConnected snap=$snap")
        publishStatus(app, force = true)
        if (!snap.autoStartBg) return
        // Headless spatial poller + passive NotificationListener run with zero visible windows.
        HeadlessTrafficEngine.start(app)
        if (!CarSyncPrefs.autoLaunchUiWindows(app)) return
        val now = SystemClock.elapsedRealtime()
        synchronized(this) {
            if (lastAutoLaunchAt != 0L && now - lastAutoLaunchAt < AUTO_LAUNCH_COOLDOWN_MS) return
            if ((!snap.flitsmeisterInstalled || snap.flitsmeisterActive) && (!snap.wazeInstalled || snap.wazeActive)) return
            lastAutoLaunchAt = now
        }
        ensureBackgroundApps(app, snap, onlyMissing = true)
    }

    /** Launches Flitsmeister (cameras) and/or Waze (base data) cleanly and settles back to Home when Accessibility is active. */
    fun ensureBackgroundApps(context: Context, snap: TrafficStatus = statusSnapshot(context), onlyMissing: Boolean = false) {
        val app = context.applicationContext
        val targets = ArrayList<String>(2)
        val flitsPkg = FLITS_PKGS.firstOrNull { isInstalled(app.packageManager, it) }
        if (flitsPkg != null && (!onlyMissing || !snap.flitsmeisterActive)) targets += flitsPkg
        if (snap.wazeInstalled && (!onlyMissing || !snap.wazeActive)) targets += WAZE_PKG
        if (targets.isEmpty()) return

        var delayMs = 0L
        targets.forEach { pkg ->
            handler.postDelayed({ launchQuietly(app, pkg) }, delayMs)
            delayMs += 1_200L
        }
        // Once launched, return phone cleanly to background/home via Accessibility when available.
        handler.postDelayed({
            WazeAccessibilityService.instance?.performGlobalAction(AccessibilityService.GLOBAL_ACTION_HOME)
            publishStatus(app, force = true)
        }, delayMs + 1_600L)
    }

    private fun launchQuietly(context: Context, pkg: String) {
        val launcher = WazeAccessibilityService.instance ?: context
        val intent = (context.packageManager.getLaunchIntentForPackage(pkg)
            ?: Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER).setPackage(pkg)).apply {
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_NO_ANIMATION)
        }
        runCatching {
            launcher.startActivity(intent)
            Log.i(TAG, "Auto-started background traffic app: $pkg")
        }.onFailure {
            Log.w(TAG, "Could not auto-start $pkg from background: ${it.message}")
        }
    }

    private fun isInstalled(pm: PackageManager, pkg: String): Boolean =
        runCatching { pm.getPackageInfo(pkg, 0) }.isSuccess

    private fun lastKnown(context: Context): Location? {
        if (ContextCompat.checkSelfPermission(context, Manifest.permission.ACCESS_FINE_LOCATION) != PackageManager.PERMISSION_GRANTED) return null
        val lm = context.getSystemService(LocationManager::class.java) ?: return null
        return runCatching { lm.getLastKnownLocation(LocationManager.GPS_PROVIDER) ?: lm.getLastKnownLocation(LocationManager.NETWORK_PROVIDER) }.getOrNull()
    }
}
