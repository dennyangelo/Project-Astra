package com.openauto.dash.companion

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.net.wifi.WifiManager
import android.provider.Settings
import android.util.Log
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.withContext
import java.util.concurrent.TimeUnit

/**
 * The phone's own hotspot, switched on when the car is there but cannot reach this
 * phone: its Bluetooth is connected and no link has come up for a while
 * ([HotspotRules]).
 *
 * Android lets no ordinary app turn the personal hotspot on - it is the system's, behind
 * a permission only a system app or a carrier app holds. Two ways are left, tried in this
 * order: the phone's own root shell (`cmd tethering start wifi`, which root may run), and
 * otherwise one notification that opens the hotspot switch, so the tap is one the driver
 * does not have to remember. The head unit then joins that hotspot as it joins any other
 * network, and the link is up over Wi-Fi.
 */
object HotspotOn {
    private const val TAG = "HotspotOn"
    private const val CHANNEL = "hotspot"
    private const val NOTIFICATION_ID = 2

    enum class Outcome {
        /** It was on already: nothing to do. */
        ALREADY_ON,

        /** Switched on here. */
        TURNED_ON,

        /** The driver was asked, with one tap on the notification. */
        ASKED,

        /** It would not go on: root was not allowed, and the driver was not asked. */
        FAILED
    }

    /** Whether this phone's hotspot is on now; false where the system will not say (Android 10 and later). */
    fun isOn(context: Context): Boolean = apState(context) == true

    /** The hidden call every hotspot widget makes; null where the system blocks it, so "unknown" is not "off". */
    private fun apState(context: Context): Boolean? = runCatching {
        val wifi = context.applicationContext.getSystemService(Context.WIFI_SERVICE) as WifiManager
        WifiManager::class.java.getMethod("isWifiApEnabled").invoke(wifi) as Boolean
    }.getOrNull()

    /** Switches the hotspot on, or asks the driver to. Off the main thread: the root shell takes seconds. */
    suspend fun ensure(context: Context): Outcome = withContext(Dispatchers.IO) {
        val app = context.applicationContext
        if (apState(app) == true) return@withContext Outcome.ALREADY_ON
        if (!startWithRoot()) {
            ask(app)
            return@withContext Outcome.ASKED
        }
        // `cmd tethering start` returns before the hotspot is up: a few seconds of looking.
        repeat(8) {
            if (apState(app) == true) return@withContext Outcome.TURNED_ON
            delay(500)
        }
        // Root said it ran and the phone will not say whether it is on: that is as good as it gets.
        if (apState(app) == null) return@withContext Outcome.TURNED_ON
        Outcome.FAILED
    }

    /**
     * `cmd tethering start wifi` as root: true when root ran it. A phone without root, or
     * with Android 10 or older (no such command), says no.
     */
    private fun startWithRoot(): Boolean = runCatching {
        val process = ProcessBuilder("su", "-c", "cmd tethering start wifi").redirectErrorStream(true).start()
        if (!process.waitFor(8, TimeUnit.SECONDS)) {
            process.destroyForcibly()
            return false
        }
        val said = runCatching { process.inputStream.bufferedReader().use { it.readText() } }.getOrDefault("")
        val ok = process.exitValue() == 0 &&
            !said.contains("Unknown command", ignoreCase = true) &&
            !said.contains("No shell command implementation", ignoreCase = true)
        if (!ok) Log.i(TAG, "root could not switch the hotspot on: ${said.trim().take(120)}")
        ok
    }.getOrDefault(false)

    /** One notification that opens the hotspot switch itself. */
    private fun ask(context: Context) {
        val manager = context.getSystemService(NotificationManager::class.java) ?: return
        manager.createNotificationChannel(
            NotificationChannel(CHANNEL, context.getString(R.string.hotspot_channel), NotificationManager.IMPORTANCE_DEFAULT)
        )
        val text = context.getString(R.string.hotspot_text)
        val open = PendingIntent.getActivity(
            context, 0, tetherSettings(context), PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
        )
        val notification = Notification.Builder(context, CHANNEL)
            .setSmallIcon(R.drawable.ic_stat_link)
            .setContentTitle(context.getString(R.string.hotspot_title))
            .setContentText(text)
            .setStyle(Notification.BigTextStyle().bigText(text))
            .setContentIntent(open)
            .setAutoCancel(true)
            .build()
        runCatching { manager.notify(NOTIFICATION_ID, notification) }
    }

    /** The hotspot switch itself, or the wireless settings on a phone that has no such screen. */
    private fun tetherSettings(context: Context): Intent {
        val direct = Intent("android.settings.TETHER_SETTINGS").addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        if (runCatching { direct.resolveActivity(context.packageManager) }.getOrNull() != null) return direct
        return Intent(Settings.ACTION_WIRELESS_SETTINGS).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
    }
}

/** When the hotspot is worth switching on, apart from Android. */
internal object HotspotRules {
    /** How long the car's Bluetooth may be connected with no link before the hotspot is offered. */
    const val PATIENCE_MS = 45_000L

    /** Between two tries: the switch takes a while, and the head unit needs time to find the network. */
    const val RETRY_GAP_MS = 5 * 60_000L

    /**
     * Whether to switch the phone's hotspot on now: the car is here (its Bluetooth is
     * connected with this phone), it has not reached this phone for [PATIENCE_MS], and the
     * switch was not tried in the last [RETRY_GAP_MS] ([lastTriedMs] 0: never tried).
     */
    fun wanted(inCar: Boolean, linked: Boolean, nearForMs: Long, lastTriedMs: Long, nowMs: Long): Boolean {
        if (!inCar || linked) return false
        if (nearForMs < PATIENCE_MS) return false
        return lastTriedMs == 0L || nowMs - lastTriedMs >= RETRY_GAP_MS
    }
}
