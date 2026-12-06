package com.openauto.dash

import android.Manifest
import android.app.AppOpsManager
import android.content.Context
import android.content.pm.PackageManager
import android.location.Location
import android.location.LocationListener
import android.location.LocationManager
import android.location.provider.ProviderProperties
import android.os.Build
import android.os.Bundle
import android.os.Looper
import android.os.Process
import android.os.SystemClock
import android.util.Log
import androidx.core.content.ContextCompat
import com.openauto.dash.link.PhoneFix
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock

/**
 * This unit's own GPS first; the linked phone's only where the unit has none.
 *
 * A phone holds 40 satellites within seconds where the K706 under the windscreen
 * takes minutes to find 15 - but the unit's own receiver is where the car really
 * is, so its position is the one used whenever it has one. While it has none (a
 * cold start in a garage, a covered antenna), each [PhoneFix] from the companion
 * is handed to Android as the "gps" provider's position (a test provider,
 * allowed through the privileged shell), so Maps, Waze and every tile use it
 * without knowing. Android stops the real receiver behind a test provider, so
 * while the phone stands in that receiver is given back every
 * [PhoneGpsRules.RECHECK_EVERY_MS] for a short window: a fix of the unit's own
 * found in that window ends the stand-in, and the unit's GPS stays first.
 */
object PhoneGps {
    private const val TAG = "PhoneGps"
    private const val PREFS = "phone_gps"
    private const val KEY_USE = "use"
    private const val GPS = LocationManager.GPS_PROVIDER

    /** The satellites behind the phone's fix in use: [used] in it, [seen] in view. */
    data class Satellites(val used: Int, val seen: Int)

    private val _enabled = MutableStateFlow(true)
    /** Settings → Phone: the phone's GPS may stand in while this unit has none. On unless turned off. */
    val enabled: StateFlow<Boolean> = _enabled

    private val _inUse = MutableStateFlow<Satellites?>(null)
    /** The phone's GPS stands in for this unit's right now; null while the unit's own is used. */
    val inUse: StateFlow<Satellites?> = _inUse

    private val _refused = MutableStateFlow(false)
    /** This unit would not let the position be replaced (no root, no ADB to allow it). */
    val refused: StateFlow<Boolean> = _refused

    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Default)
    private val lock = Mutex()
    private var appContext: Context? = null

    /** What this unit's own receiver last said: since when ([ownFixAt], elapsed realtime) and how wide. */
    @Volatile private var ownFixAt = 0L
    @Volatile private var ownAccuracyM = Float.MAX_VALUE

    /** The phone's last fix as it arrived here, and when. */
    private var phoneFix: PhoneFix? = null
    private var phoneFixAt = 0L

    /** Our test provider is in place: the phone stands in for this unit's receiver. */
    @Volatile private var providerUp = false
    /** When the stand-in began, and until when the unit's own receiver was given back to look for a fix. */
    private var standingSince = 0L
    private var recheckUntil = 0L
    private var grantTried = false

    fun start(context: Context) {
        if (appContext != null) return
        val app = context.applicationContext
        appContext = app
        _enabled.value = app.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getBoolean(KEY_USE, true)
        // The unit's own receiver, watched for as long as the app runs: it decides who comes first.
        watchOwn(app)
        scope.launch {
            // A provider left from before a crash would hold the GPS on a frozen position.
            lock.withLock { removeProvider(app) }
            while (true) {
                delay(1_000)
                runCatching { lock.withLock { reconcile() } }.onFailure { Log.w(TAG, "could not weigh the GPS", it) }
            }
        }
    }

    fun setEnabled(context: Context, on: Boolean) {
        _enabled.value = on
        context.applicationContext.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putBoolean(KEY_USE, on).apply()
        if (!on) scope.launch { lock.withLock { appContext?.let { giveBack(it) } } }
    }

    /** A fix from the linked phone: it stands in only while this unit has no fix of its own. */
    fun feed(fix: PhoneFix) {
        if (appContext == null || !_enabled.value || DemoMode.isOn || _refused.value) return
        if (!PhoneGpsRules.usable(fix.accuracyM, fix.ageMs)) return
        phoneFix = fix
        phoneFixAt = SystemClock.elapsedRealtime()
        scope.launch { lock.withLock { reconcile() } }
    }

    /** The phone is gone: its last position must not stay. */
    fun linkDown() {
        phoneFix = null
        phoneFixAt = 0L
        scope.launch { lock.withLock { appContext?.let { giveBack(it) } } }
    }

    /**
     * Weighs the unit's own fix against the phone's: the phone stands in only when the
     * unit has no fix of its own (or one so wide that a sharp phone fix is plainly
     * better), and is dropped again as soon as the unit has a position. Held under [lock].
     */
    private suspend fun reconcile() {
        val app = appContext ?: return
        val now = SystemClock.elapsedRealtime()
        if (!_enabled.value || DemoMode.isOn || _refused.value) return giveBack(app)
        val fix = phoneFix ?: return giveBack(app)
        // Nothing from the phone for the last seconds (link dropped, out of range): nothing to stand in with.
        if (PhoneGpsRules.stale(phoneFixAt, now)) return giveBack(app)
        // The window in which the unit's own receiver was given back: let it answer before deciding.
        if (recheckUntil != 0L) {
            if (now < recheckUntil) return
            recheckUntil = 0L
            if (PhoneGpsRules.fresh(ownAgeMs(now))) {
                Log.i(TAG, "the unit's own GPS is back: the phone no longer stands in")
                return
            }
        }
        if (providerUp) {
            // Standing in, Android has the unit's receiver stopped: every so often it gets a few seconds to itself.
            if (now - standingSince >= PhoneGpsRules.RECHECK_EVERY_MS) {
                removeProvider(app)
                recheckUntil = now + PhoneGpsRules.RECHECK_WINDOW_MS
                Log.i(TAG, "checking whether the unit's own GPS is back")
                return
            }
            if (PhoneGpsRules.standIn(ownAgeMs(now), ownAccuracyM, fix.accuracyM)) return push(app, fix)
            return giveBack(app)
        }
        if (!PhoneGpsRules.standIn(ownAgeMs(now), ownAccuracyM, fix.accuracyM)) return
        if (!takeOver(app)) return
        standingSince = now
        push(app, fix)
    }

    /** This unit's own fix, as an age; null when it never had one. */
    private fun ownAgeMs(nowMs: Long): Long? = if (ownFixAt <= 0L) null else (nowMs - ownFixAt).coerceAtLeast(0L)

    /** The unit's own receiver is the one used again, until it loses the sky once more. */
    private fun giveBack(context: Context) {
        if (providerUp) removeProvider(context)
        standingSince = 0L
        recheckUntil = 0L
    }

    /**
     * This unit's own receiver, heard all the while: its last fix and how wide it was is
     * what decides whether the phone may stand in. Needs the location permission the
     * unit's own tiles already ask for; without it the phone simply never stands in.
     */
    private fun watchOwn(context: Context) {
        if (ContextCompat.checkSelfPermission(context, Manifest.permission.ACCESS_FINE_LOCATION) != PackageManager.PERMISSION_GRANTED) {
            Log.i(TAG, "no location permission: the unit's own GPS is not watched, the phone never stands in")
            return
        }
        val lm = context.getSystemService(LocationManager::class.java) ?: return
        runCatching {
            lm.getLastKnownLocation(GPS)?.let(::sawOwn)
            lm.requestLocationUpdates(GPS, 1_000L, 0f, ownListener, Looper.getMainLooper())
        }.onFailure { Log.w(TAG, "cannot watch the unit's own GPS", it) }
    }

    private val ownListener = object : LocationListener {
        override fun onLocationChanged(location: Location) = sawOwn(location)
        @Deprecated("Deprecated in Java")
        override fun onStatusChanged(provider: String?, status: Int, extras: Bundle?) = Unit
        override fun onProviderEnabled(provider: String) = Unit
        override fun onProviderDisabled(provider: String) = Unit
    }

    /** What this unit's own receiver says; a fix of our own test provider is not the unit's. */
    private fun sawOwn(location: Location) {
        if (providerUp || location.provider != GPS) return
        val ageMs = ((SystemClock.elapsedRealtimeNanos() - location.elapsedRealtimeNanos) / 1_000_000).coerceAtLeast(0L)
        ownFixAt = SystemClock.elapsedRealtime() - ageMs
        ownAccuracyM = if (location.hasAccuracy()) location.accuracy else PhoneGpsRules.MAX_ACCURACY_M
    }

    @Suppress("DEPRECATION")
    private suspend fun takeOver(context: Context): Boolean {
        if (!mockAllowed(context)) {
            if (grantTried) return false
            grantTried = true
            // The Play edition has no shell: the driver picks Dashwheel as the mock location app in the developer options.
            val out = if (Edition.play) "no shell in the Play edition"
            else runCatching { DockShell.shell(context, "appops set ${context.packageName} android:mock_location allow") }
                .getOrElse { "failed: ${it.message}" }
            if (!mockAllowed(context)) {
                Log.w(TAG, "mock location not allowed: ${out.trim()}")
                _refused.value = true
                return false
            }
        }
        val lm = context.getSystemService(LocationManager::class.java) ?: return false
        return try {
            lm.addTestProvider(
                GPS, false, true, false, false, true, true, true,
                // Plain ints, inlined: the same values Android 10 knew as Criteria's.
                ProviderProperties.POWER_USAGE_LOW, ProviderProperties.ACCURACY_FINE
            )
            lm.setTestProviderEnabled(GPS, true)
            providerUp = true
            Log.i(TAG, "the phone's GPS stands in for this unit's")
            true
        } catch (e: RuntimeException) {
            Log.w(TAG, "could not stand in for the GPS", e)
            _refused.value = e is SecurityException
            false
        }
    }

    private fun push(context: Context, fix: PhoneFix) {
        val lm = context.getSystemService(LocationManager::class.java) ?: return
        val (elapsedNs, wallMs) = PhoneGpsRules.fixTimes(fix.ageMs, SystemClock.elapsedRealtimeNanos(), System.currentTimeMillis())
        val location = Location(GPS).apply {
            latitude = fix.lat
            longitude = fix.lng
            accuracy = fix.accuracyM
            time = wallMs
            elapsedRealtimeNanos = elapsedNs
            fix.speedMps?.let { speed = it }
            fix.bearingDeg?.let { bearing = it }
            fix.altitudeM?.let { altitude = it }
            // Where Android itself puts the count, for apps that show it.
            extras = Bundle().apply { putInt("satellites", fix.satellites) }
        }
        try {
            lm.setTestProviderLocation(GPS, location)
            _inUse.value = Satellites(fix.satellites, fix.seen)
        } catch (e: RuntimeException) {
            // The provider went (another app, a revoked permission): taken over again on the next fix.
            Log.w(TAG, "fix not taken", e)
            providerUp = false
            _inUse.value = null
        }
    }

    private fun removeProvider(context: Context) {
        val lm = context.getSystemService(LocationManager::class.java)
        if (lm != null && mockAllowed(context)) runCatching { lm.removeTestProvider(GPS) }
        providerUp = false
        _inUse.value = null
    }

    private fun mockAllowed(context: Context): Boolean {
        val ops = context.getSystemService(AppOpsManager::class.java) ?: return false
        return runCatching {
            val mode = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                ops.unsafeCheckOpNoThrow(AppOpsManager.OPSTR_MOCK_LOCATION, Process.myUid(), context.packageName)
            } else {
                @Suppress("DEPRECATION")
                ops.checkOpNoThrow(AppOpsManager.OPSTR_MOCK_LOCATION, Process.myUid(), context.packageName)
            }
            mode == AppOpsManager.MODE_ALLOWED
        }.getOrDefault(false)
    }
}

/** The decisions behind [PhoneGps], apart from Android. */
internal object PhoneGpsRules {
    /** A phone fix wider than this (indoors, in a bag) is no better than the unit's. */
    const val MAX_ACCURACY_M = 50f

    /** A fix older than this on arrival (the link stalled) would put the car behind itself. */
    const val MAX_AGE_MS = 3_000L

    /** No fix from the phone for this long: its last position is dropped and the unit's own GPS is used. */
    const val STALE_MS = 4_000L

    /** A fix of this unit's own receiver this recent is the one used: the phone is the fallback, never the other way round. */
    const val OWN_FRESH_MS = 8_000L

    /** While the phone stands in, the unit's own receiver is given back this often to look for the sky again. */
    const val RECHECK_EVERY_MS = 90_000L

    /** ...and for this long. A fix of the unit's own found in the window ends the stand-in. */
    const val RECHECK_WINDOW_MS = 6_000L

    fun usable(accuracyM: Float, ageMs: Long): Boolean = accuracyM in 0f..MAX_ACCURACY_M && ageMs in 0..MAX_AGE_MS

    fun stale(lastFixAtMs: Long, nowMs: Long): Boolean = nowMs - lastFixAtMs > STALE_MS

    /** The unit's own receiver said where the car is this recently ([ownAgeMs] null when it never did). */
    fun fresh(ownAgeMs: Long?): Boolean = ownAgeMs != null && ownAgeMs in 0..OWN_FRESH_MS

    /**
     * Whether the phone's fix should stand in now: only when the unit has none of its
     * own, or one so wide (a garage, a covered antenna) that a sharp phone fix is
     * plainly better. With a fix of its own the unit stays first, however sharp the
     * phone's is: the car is where its own receiver says it is.
     */
    fun standIn(ownAgeMs: Long?, ownAccuracyM: Float, phoneAccuracyM: Float): Boolean {
        if (!fresh(ownAgeMs)) return true
        if (ownAccuracyM <= MAX_ACCURACY_M) return false
        return phoneAccuracyM in 0f..(ownAccuracyM / 3f)
    }

    /**
     * The fix's time on this unit's two clocks, since start and on the wall,
     * from its age: the phone's clocks are not this unit's.
     */
    fun fixTimes(ageMs: Long, nowElapsedNs: Long, nowWallMs: Long): Pair<Long, Long> {
        val age = ageMs.coerceAtLeast(0)
        return (nowElapsedNs - age * 1_000_000L).coerceAtLeast(0) to nowWallMs - age
    }
}
