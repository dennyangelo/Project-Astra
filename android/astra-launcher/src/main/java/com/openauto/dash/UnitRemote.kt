package com.openauto.dash

import android.content.Context
import android.content.Intent
import android.os.Handler
import android.os.Looper
import com.openauto.dash.link.PhoneMediaKey
import com.openauto.dash.link.UnitControl
import com.openauto.dash.link.UnitStatus

/**
 * The phone as a remote, like casting to a TV (Astra Link's card in the shade
 * and its Remote screen): the unit's volume, its player (including live timeline),
 * and its home screen. Every command is answered with [UnitStatus].
 */
internal object UnitRemote {
    private val main = Handler(Looper.getMainLooper())

    /** On the link's thread. */
    fun handle(context: Context, c: UnitControl) {
        val app = context.applicationContext
        main.post {
            runCatching {
                val media = CarMediaController.shared(app)
                when (c.action) {
                    UnitControl.Action.VOLUME_UP -> MediaVolume.raise(app, show = true)
                    UnitControl.Action.VOLUME_DOWN -> MediaVolume.lower(app, show = true)
                    UnitControl.Action.VOLUME_SET -> MediaVolume.set(app, c.value, show = true)
                    UnitControl.Action.MUTE -> MediaVolume.toggleMute(app, show = true)
                    UnitControl.Action.PLAY_PAUSE -> media.playPause()
                    UnitControl.Action.PLAY -> media.play()
                    UnitControl.Action.PAUSE -> media.pause()
                    UnitControl.Action.SEEK_TO -> media.seekTo(c.positionMs)
                    UnitControl.Action.SEEK_BACK -> media.seekBy(-PhoneMediaKey.SEEK_STEP_MS)
                    UnitControl.Action.SEEK_FORWARD -> media.seekBy(PhoneMediaKey.SEEK_STEP_MS)
                    UnitControl.Action.NEXT -> media.next()
                    UnitControl.Action.PREVIOUS -> media.previous()
                    UnitControl.Action.HOME -> app.startActivity(
                        Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_HOME).setPackage(app.packageName)
                            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                    )
                    UnitControl.Action.MAP -> (app.packageManager.getLaunchIntentForPackage(WazeScreen.PACKAGE)
                        ?: Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_HOME).setPackage(app.packageName))
                        .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK).let(app::startActivity)
                    UnitControl.Action.STATUS -> Unit
                }
            }
            // The unit's own volume and session state update asynchronously: read back shortly after.
            main.postDelayed({ status(app) }, 220)
        }
    }

    fun status(context: Context) {
        val audio = MediaVolume.audio(context)
        val media = CarMediaController.shared(context)
        val state = media.mediaState.value
        val shownPkg = media.shownPackage().orEmpty()
        val mediaApp = when (shownPkg) {
            "com.google.android.youtube" -> "youtube"
            "com.google.android.apps.youtube.music" -> "ytmusic"
            else -> ""
        }
        PhoneLink.send(
            UnitStatus(
                volume = runCatching { MediaVolume.level(audio) }.getOrDefault(0),
                maxVolume = runCatching { MediaVolume.max(audio) }.getOrDefault(15),
                muted = runCatching { MediaVolume.isMuted(audio) }.getOrDefault(false),
                playing = state.isPlaying || audio.isMusicActive,
                title = state.title,
                artist = state.artist,
                positionMs = media.positionMs(),
                durationMs = state.durationMs,
                mediaApp = mediaApp
            )
        )
    }
}
