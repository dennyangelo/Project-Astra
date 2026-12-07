package com.openauto.dash.companion

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import androidx.core.app.NotificationCompat
import androidx.core.app.RemoteInput
import com.openauto.dash.link.TypeText

/**
 * A text field was selected on the car's screen: the phone offers itself as its keyboard. With this
 * app in front, its keyboard card opens at once. Otherwise Android does not let an app open its own
 * screen from the background (it was asked, nothing came): a notification instead, to type straight
 * into (its reply field goes to the car's field) or to tap for the keyboard card.
 */
internal object CarKeyboardPrompt {
    private const val CHANNEL = "car_keyboard"
    private const val ID = 4711
    const val KEY_TEXT = "car_text"

    /** This app's screen is in front (set by [MainActivity]). */
    @Volatile var inFront = false

    fun show(context: Context) {
        val open = Intent(context, MainActivity::class.java).apply {
            putExtra("open_keyboard", true)
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP)
        }
        if (inFront) {
            runCatching { context.startActivity(open) }
            return
        }
        val nm = context.getSystemService(NotificationManager::class.java) ?: return
        nm.createNotificationChannel(NotificationChannel(CHANNEL, "Typen op de auto", NotificationManager.IMPORTANCE_HIGH))
        val tap = PendingIntent.getActivity(context, 1, open, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        val replyIntent = Intent(context, CarKeyboardReplyReceiver::class.java)
        // mutable: the system puts the typed text into it
        val reply = PendingIntent.getBroadcast(context, 2, replyIntent, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_MUTABLE)
        val input = RemoteInput.Builder(KEY_TEXT).setLabel("Typ voor de auto").build()
        val action = NotificationCompat.Action.Builder(R.drawable.ic_notif_car, "Typen", reply)
            .addRemoteInput(input).setAllowGeneratedReplies(false).build()
        val n = NotificationCompat.Builder(context, CHANNEL)
            .setSmallIcon(R.drawable.ic_notif_car)
            .setContentTitle("Tekstveld op de auto")
            .setContentText("Typ hier, of tik voor het toetsenbord")
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setCategory(NotificationCompat.CATEGORY_MESSAGE)
            .setContentIntent(tap)
            .addAction(action)
            .setAutoCancel(true)
            .setOnlyAlertOnce(true)
            .setTimeoutAfter(90_000L)
            .build()
        runCatching { nm.notify(ID, n) }
    }

    fun hide(context: Context) {
        context.getSystemService(NotificationManager::class.java)?.cancel(ID)
    }
}

/** The notification's reply: into the car's selected field, then the notification goes. */
class CarKeyboardReplyReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        val text = RemoteInput.getResultsFromIntent(intent)?.getCharSequence(CarKeyboardPrompt.KEY_TEXT)?.toString().orEmpty()
        if (text.isNotEmpty()) CarKeyboard.send(text, TypeText.Mode.REPLACE, enter = true)
        CarKeyboardPrompt.hide(context)
    }
}
