package com.astra.apps

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.os.IBinder
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.delay
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch

/**
 * Measures while you use the unit as always: a foreground service (with its notification), so
 * Android does not stop it. It samples every [Usage.INTERVAL_MS] until the chosen time is up.
 */
class MeasureService : Service() {
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    private var job: Job? = null

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        if (intent?.action == ACTION_STOP) {
            Usage.end(this)
            stopSelf()
            return START_NOT_STICKY
        }
        val minutes = intent?.getIntExtra(EXTRA_MINUTES, 30) ?: 30
        startForeground(NOTE_ID, note("Measuring app usage for $minutes min"))
        alive = true
        Usage.begin(this, minutes * 60_000L)
        job?.cancel()
        job = scope.launch {
            while (isActive && System.currentTimeMillis() < Usage.state.value.endsAt && Usage.state.value.running) {
                Usage.sample(this@MeasureService)
                delay(Usage.INTERVAL_MS)
            }
            Usage.end(this@MeasureService)
            stopSelf()
        }
        return START_NOT_STICKY
    }

    override fun onDestroy() {
        alive = false
        job?.cancel()
        if (Usage.state.value.running) Usage.end(this)
        super.onDestroy()
    }

    private fun note(text: String): Notification {
        val nm = getSystemService(NotificationManager::class.java)
        nm.createNotificationChannel(NotificationChannel(CHANNEL, "Measuring", NotificationManager.IMPORTANCE_LOW))
        val open = PendingIntent.getActivity(this, 0, Intent(this, MainActivity::class.java), PendingIntent.FLAG_IMMUTABLE)
        return Notification.Builder(this, CHANNEL)
            .setSmallIcon(R.drawable.ic_apps)
            .setContentTitle("Astra Apps")
            .setContentText(text)
            .setContentIntent(open)
            .setOngoing(true)
            .build()
    }

    companion object {
        private const val CHANNEL = "measure"
        private const val NOTE_ID = 1
        private const val EXTRA_MINUTES = "minutes"
        private const val ACTION_STOP = "stop"

        @Volatile var alive = false
            private set

        fun start(context: Context, minutes: Int) {
            context.startForegroundService(Intent(context, MeasureService::class.java).putExtra(EXTRA_MINUTES, minutes))
        }

        fun stop(context: Context) {
            context.startService(Intent(context, MeasureService::class.java).setAction(ACTION_STOP))
        }
    }
}
