package com.openauto.dash.companion

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.os.Build
import android.os.IBinder
import android.os.SystemClock
import android.util.Log
import android.view.View
import android.widget.RemoteViews
import androidx.core.content.ContextCompat
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

/**
 * Keeps [LinkServer] listening while the phone is in a pocket: a foreground
 * service with a permanent card of the app's own, saying whether the car is
 * connected, in the shade and, on Android 16, by the clock. Runs only while
 * sharing is on and at least one car is paired. The same state is offered as a
 * quick settings tile ([AstraLinkTile]), which is where a phone puts what sits
 * beside Wi-Fi.
 * Also follows the phone calls ([PhoneCalls]), and the favourites, call log
 * and calendar ([PhoneLists]), and shares the GPS with a linked car
 * ([PhoneGpsShare]), for as long as it runs.
 */
class LinkService : Service() {
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main)
    /** The notification is up: the service may stay. */
    private var foreground = false

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onCreate() {
        super.onCreate()
        createChannel()
        // Started again by the system after it was killed for memory, the app in the
        // background and not yet let off battery saving: Android refuses the
        // notification, and that used to end the whole app. The next open, or the
        // car's Bluetooth, starts the sharing again.
        try {
            startForeground(NOTIFICATION_ID, notification(LinkServer.state.value), ServiceInfo.FOREGROUND_SERVICE_TYPE_CONNECTED_DEVICE)
        } catch (e: RuntimeException) {
            Log.w("LinkService", "could not start in the foreground", e)
            stopSelf()
            return
        }
        foreground = true
        LinkServer.start(this)
        PhoneCalls.start(this)
        PhoneLists.start(this)
        PhoneMedia.start(this)
        PhoneBatteryWatch.start(this)
        PhoneGpsShare.start(this)
        ClipServer.start(this)
        // The app is seldom opened once set up: sharing starting is the other time to look for a new build.
        CompanionUpdate.check(this)
        scope.launch {
            LinkServer.state.collect { state ->
                // Linked: the car's volume for the remote in the card, at once.
                if (state is LinkState.Connected) UnitRemoteControl.send("STATUS")
                else UnitRemoteControl.status.value = null
                update(state)
            }
        }
        scope.launch {
            UnitRemoteControl.status.collect { update(LinkServer.state.value) }
        }
        // The card's last line: the shade tells where a link that will not come up stops.
        scope.launch {
            LinkServer.lastEvent.collect { update(LinkServer.state.value) }
        }
        watchHotspot()
    }

    /**
     * The car is here (its own Bluetooth is connected with this phone) but has not reached
     * this phone for a while: the hotspot is switched on, or the driver is asked to, so the
     * link can come up over Wi-Fi. Root does the switching where the phone has it, and a
     * phone without root gets one notification with the hotspot switch behind it
     * ([HotspotOn], [HotspotRules]).
     */
    private fun watchHotspot() {
        scope.launch {
            var nearSince = 0L
            var triedAt = 0L
            while (true) {
                delay(5_000)
                val inCar = CarBluetooth.inCar.value
                val linked = LinkServer.state.value is LinkState.Connected
                val now = SystemClock.elapsedRealtime()
                // The wait runs from the moment the car is here with no link: out of the car, or a link
                // that comes up (or comes back), starts it over.
                if (nearSince == 0L || !inCar || linked) nearSince = now
                if (!HotspotRules.wanted(inCar, linked, nearForMs = now - nearSince, lastTriedMs = triedAt, nowMs = now)) continue
                triedAt = now
                when (HotspotOn.ensure(this@LinkService)) {
                    HotspotOn.Outcome.ALREADY_ON -> Unit
                    HotspotOn.Outcome.TURNED_ON -> LinkServer.note("the phone's hotspot is on: the car can join it now")
                    HotspotOn.Outcome.ASKED -> LinkServer.note("the car cannot reach this phone: the hotspot switch was offered")
                    HotspotOn.Outcome.FAILED -> LinkServer.note("the car cannot reach this phone, and the hotspot would not switch on")
                }
            }
        }
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        // Stopped from the card in the shade: sharing off, and the service ends with it below.
        // A remote button in the card: straight to the car.
        if (intent?.action == ACTION_CONTROL) {
            intent.getStringExtra(EXTRA_CONTROL)?.let { UnitRemoteControl.send(it) }
            return START_STICKY
        }
        if (intent?.action == ACTION_STOP) {
            PairedUnits.setEnabled(this, false)
            AstraLinkTile.refresh(this)
            stopSelf()
            return START_NOT_STICKY
        }
        if (!foreground || !shouldRun(this)) {
            stopSelf()
            return START_NOT_STICKY
        }
        LinkServer.start(this)
        return START_STICKY
    }

    override fun onDestroy() {
        scope.cancel()
        PhoneCalls.stop(this)
        PhoneLists.stop(this)
        PhoneMedia.stop()
        PhoneBatteryWatch.stop()
        PhoneGpsShare.stop()
        ClipServer.stop()
        LinkServer.stop()
        super.onDestroy()
    }

    private fun createChannel() {
        val manager = getSystemService(NotificationManager::class.java)
        // The channel was IMPORTANCE_MIN, and a channel's importance is the user's once it is
        // made: Android would keep the car's icon out of the status bar for good. A new id is
        // the one way to the place and the look this needs; the old one goes, unused.
        manager.deleteNotificationChannel("link")
        val channel = NotificationChannel(CHANNEL, getString(R.string.service_channel), NotificationManager.IMPORTANCE_DEFAULT).apply {
            setShowBadge(false)
            // Silent all the same: no sound, no buzz, no heads-up. Only the place in the shade.
            setSound(null, null)
            enableVibration(false)
            description = getString(R.string.service_channel_detail)
            lockscreenVisibility = Notification.VISIBILITY_PUBLIC
        }
        manager.createNotificationChannel(channel)
    }

    /** Reposts the card, and lets the quick settings tile say the same. */
    private fun update(state: LinkState) {
        getSystemService(NotificationManager::class.java).notify(NOTIFICATION_ID, notification(state))
        AstraLinkTile.refresh(this)
    }

    /**
     * The notification: the app's own card, not Android's row. The collapsed one says in a line
     * what the link is doing, a second what that means, and the chip on the right says it in a
     * word; the opened card adds the last thing that happened on the link (the line to read when
     * the car will not connect) and the two things one does with it.
     *
     * Android 16 lets an ongoing notification ask to be promoted (Live Updates), and then it
     * sits by the clock with the chip's word beside the Wi-Fi and battery icons. The system
     * decides; older versions are asked nothing and show the same card.
     */
    private fun notification(state: LinkState): Notification {
        val open = PendingIntent.getActivity(
            this, 0, Intent(this, MainActivity::class.java), PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
        )
        val stop = PendingIntent.getService(
            this, 1, Intent(this, LinkService::class.java).setAction(ACTION_STOP), PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
        )
        val status = when (state) {
            is LinkState.Connected -> getString(R.string.status_connected, state.unitName)
            LinkState.Unavailable -> getString(R.string.status_unavailable)
            else -> getString(R.string.status_waiting)
        }
        val detail = when (state) {
            is LinkState.Connected -> getString(R.string.link_detail_connected)
            LinkState.Unavailable -> getString(R.string.link_detail_unavailable)
            else -> getString(R.string.link_detail_waiting)
        }
        val chip = when (state) {
            is LinkState.Connected -> getString(R.string.link_chip_live)
            LinkState.Unavailable -> getString(R.string.link_chip_off)
            else -> getString(R.string.link_chip_waiting)
        }
        val chipColor = when (state) {
            is LinkState.Connected -> ACCENT
            LinkState.Unavailable -> MUTED
            else -> AMBER
        }
        val event = LinkServer.lastEvent.value
        val row = RemoteViews(packageName, R.layout.notification_link).apply {
            setTextViewText(R.id.link_status, status)
            setTextViewText(R.id.link_detail, detail)
            setTextViewText(R.id.link_chip, chip)
            setTextColor(R.id.link_chip, chipColor)
            setOnClickPendingIntent(R.id.link_row, open)
        }
        val card = RemoteViews(packageName, R.layout.notification_link_expanded).apply {
            setTextViewText(R.id.link_status, status)
            setTextViewText(R.id.link_detail, detail)
            setTextViewText(R.id.link_chip, chip)
            setTextColor(R.id.link_chip, chipColor)
            // Kept from the last link event: what was last true, between two of them.
            setTextViewText(R.id.link_event, event.orEmpty())
            setViewVisibility(R.id.link_event, if (event == null) View.GONE else View.VISIBLE)
            setOnClickPendingIntent(R.id.link_open, open)
            setOnClickPendingIntent(R.id.link_stop, stop)
            // The remote, like a cast card: the car's volume and player, while linked.
            val linked = state is LinkState.Connected
            setViewVisibility(R.id.link_remote, if (linked) View.VISIBLE else View.GONE)
            if (linked) {
                val st = UnitRemoteControl.status.value
                setTextViewText(
                    R.id.link_volume,
                    if (st == null) getString(R.string.remote_volume_unknown)
                    else if (st.muted) getString(R.string.remote_muted)
                    else getString(R.string.remote_volume, st.volume, st.maxVolume)
                )
                listOf(
                    R.id.rc_vol_down to "VOLUME_DOWN", R.id.rc_prev to "PREVIOUS", R.id.rc_play to "PLAY_PAUSE",
                    R.id.rc_next to "NEXT", R.id.rc_vol_up to "VOLUME_UP", R.id.rc_mute to "MUTE"
                ).forEachIndexed { i, (id, action) ->
                    setOnClickPendingIntent(
                        id, PendingIntent.getService(
                            this@LinkService, 10 + i,
                            Intent(this@LinkService, LinkService::class.java).setAction(ACTION_CONTROL).putExtra(EXTRA_CONTROL, action),
                            PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
                        )
                    )
                }
            }
        }
        return Notification.Builder(this, CHANNEL)
            .setSmallIcon(R.drawable.ic_stat_link)
            .setContentTitle(getString(R.string.app_name))
            .setContentText(status)
            .setContentIntent(open)
            .setOngoing(true)
            .setAutoCancel(false)
            .setOnlyAlertOnce(true)
            .setShowWhen(false)
            .setLocalOnly(true)
            .setCategory(Notification.CATEGORY_SERVICE)
            .setColor(ACCENT)
            // What a watch, or a shade that cannot draw the card, falls back to.
            .setCustomContentView(row)
            .setCustomBigContentView(card)
            .apply {
                // Up at once, not after the ten seconds Android may hold a foreground service's
                // notification back, which is what made the old one look like it never came.
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                    setForegroundServiceBehavior(Notification.FOREGROUND_SERVICE_IMMEDIATE)
                }
                // Live Updates (Android 16): the word by the clock, if the system promotes the
                // card. Google's guidance is that promoted ones are not custom views, so the
                // card is not made one; this asks for the chip and leaves the call to Android.
                if (Build.VERSION.SDK_INT >= 36) {
                    setShortCriticalText(chip)
                }
            }
            .build()
    }

    companion object {
        private const val CHANNEL = "link_status"
        private const val NOTIFICATION_ID = 1
        /** Astra red; [AMBER] while it waits, [MUTED] when it gave up: the chip's text colour. */
        private const val ACCENT = 0xFFFF1A12.toInt()
        private const val AMBER = 0xFFFFB020.toInt()
        private const val MUTED = 0xFF9AA1AB.toInt()
        /** From the card in the shade: sharing off. */
        private const val ACTION_STOP = "com.openauto.dash.companion.STOP_SHARING"
        /** From the card's remote: one [com.openauto.dash.link.UnitControl.Action] to the car. */
        const val ACTION_CONTROL = "com.openauto.dash.companion.UNIT_CONTROL"
        const val EXTRA_CONTROL = "action"

        /** Sharing on, a car paired, and, with "Start in the car", the car's Bluetooth connected. */
        fun shouldRun(context: Context): Boolean =
            PairedUnits.isEnabled(context) && PairedUnits.load(context).isNotEmpty() && CarBluetooth.allowsSharing(context)

        /** Starts or stops the service to match [shouldRun]. */
        fun sync(context: Context) {
            val intent = Intent(context, LinkService::class.java)
            if (shouldRun(context)) {
                runCatching { ContextCompat.startForegroundService(context, intent) }
            } else {
                context.stopService(intent)
            }
        }
    }
}
