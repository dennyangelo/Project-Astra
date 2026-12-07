package com.openauto.dash

import android.content.Context
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.scaleIn
import androidx.compose.animation.scaleOut
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.MusicNote
import androidx.compose.material.icons.filled.SmartDisplay
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow

/**
 * YouTube and YouTube Music never play over each other on the unit. When the second one starts
 * while the first is playing (on the unit, or sent from the phone), the second is held (paused, or
 * not opened yet) and Astra asks which one to go on with. The one not chosen is paused, so two
 * soundtracks never run through each other. [chosen] tells the phone link which one won, so the
 * phone can pause its own copy of the other (two ways).
 */
internal object MediaChoice {
    const val YOUTUBE = "com.google.android.youtube"
    const val YT_MUSIC = "com.google.android.apps.youtube.music"
    private val FAMILY = setOf(YOUTUBE, YT_MUSIC)
    /** Without an answer the one that was playing simply goes on. */
    private const val ASK_MS = 15_000L

    /** [playing] goes on now; [wants] asked to start. [start] opens [wants] when it is chosen (a cast), else it is resumed. */
    data class Ask(val playing: String, val wants: String, val start: (() -> Unit)? = null, val at: Long = System.currentTimeMillis())

    private val _ask = MutableStateFlow<Ask?>(null)
    val ask: StateFlow<Ask?> = _ask

    private val _chosen = MutableStateFlow<String?>(null)
    /** The package the driver went on with last (for the phone link). */
    val chosen: StateFlow<String?> = _chosen

    /** The one of the two that played alone last: the one already going when both play. */
    private var lastAlone: String? = null

    fun label(pkg: String): String = if (pkg == YT_MUSIC) "YouTube Music" else "YouTube"

    /**
     * From [CarMediaController]'s every pick: both playing at once means the one opened last wins
     * and the other pauses (here and on the phone): no question, the driver just opened it.
     */
    fun observe(context: Context, views: List<SessionView>) {
        val playing = views.filter { it.mood == SessionMood.PLAYING && it.pkg in FAMILY }.mapNotNull { it.pkg }.distinct()
        if (playing.size == 1) { lastAlone = playing[0]; return }
        val (old, newcomer) = held(playing, lastAlone) ?: return
        switchTo(context, newcomer, old)
    }

    /** [keep] goes on, [other] pauses; the phone is told, so its copy of [other] pauses too. */
    private fun switchTo(context: Context, keep: String, other: String) {
        CarMediaController.shared(context).controlPackage(other, "pause")
        lastAlone = keep
        _chosen.value = keep
        runCatching { PhoneLink.send(com.openauto.dash.link.MediaChosen(keep)) }
    }

    /**
     * Of the YouTube apps playing now: (the one going on, the one held), or null when there is no
     * clash. The one going on is the one that played alone last; without one, the first listed.
     */
    fun held(playing: List<String>, lastAlone: String?): Pair<String, String>? {
        val both = playing.filter { it in FAMILY }.distinct()
        if (both.size < 2) return null
        val old = lastAlone?.takeIf { it in both } ?: both.first()
        return old to both.first { it != old }
    }

    /**
     * Before something (a cast from the phone) starts [pkg]: true when it may start now; false
     * when the other one is playing, in which case Astra asks and runs [start] if [pkg] is chosen.
     */
    fun mayStart(context: Context, pkg: String, @Suppress("UNUSED_PARAMETER") start: () -> Unit): Boolean {
        if (pkg !in FAMILY) return true
        val other = FAMILY.first { it != pkg }
        // the one opened last wins: the cast moves over to it, the other pauses
        if (CarMediaController.shared(context).isPlaying(other)) switchTo(context, pkg, other)
        return true
    }

    fun choose(context: Context, keep: String) {
        val a = _ask.value ?: return
        _ask.value = null
        val media = CarMediaController.shared(context)
        if (keep == a.wants) {
            media.controlPackage(a.playing, "pause")
            lastAlone = a.wants
            val start = a.start
            if (start != null) start() else media.controlPackage(a.wants, "play")
        } else {
            media.controlPackage(a.wants, "pause")
            lastAlone = a.playing
        }
        _chosen.value = keep
        // the phone pauses its own copy of the other one (two ways: the car and the phone agree)
        runCatching { PhoneLink.send(com.openauto.dash.link.MediaChosen(keep)) }
    }
}

/** The question itself: two big buttons over everything, the one playing now first. */
@Composable
internal fun MediaChoiceOverlay(modifier: Modifier = Modifier) {
    val context = LocalContext.current
    val ask by MediaChoice.ask.collectAsState()
    LaunchedEffect(ask) {
        val a = ask ?: return@LaunchedEffect
        delay(15_000L)
        if (MediaChoice.ask.value === a) MediaChoice.choose(context, a.playing)
    }
    AnimatedVisibility(
        visible = ask != null,
        enter = fadeIn(tween(220)) + scaleIn(tween(260), initialScale = 0.94f),
        exit = fadeOut(tween(200)) + scaleOut(tween(200), targetScale = 0.96f),
        modifier = modifier,
    ) {
        val a = ask ?: return@AnimatedVisibility
        Box(
            Modifier.fillMaxSize().background(Color(0xB3000000))
                // a tap next to the card: keep what plays
                .clickable(remember { MutableInteractionSource() }, null) { MediaChoice.choose(context, a.playing) },
            contentAlignment = Alignment.Center,
        ) {
            Column(
                Modifier.width(560.dp).clip(RoundedCornerShape(28.dp)).background(Color(0xFF07070A))
                    .border(1.dp, Color(0x66FF1A12), RoundedCornerShape(28.dp))
                    .clickable(remember { MutableInteractionSource() }, null) { }
                    .padding(28.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
            ) {
                Text("Met welke wil je verder?", color = Color.White, fontSize = 24.sp, fontWeight = FontWeight.Bold)
                Spacer(Modifier.height(8.dp))
                Text(
                    "${MediaChoice.label(a.wants)} wil starten terwijl ${MediaChoice.label(a.playing)} speelt. " +
                        "Twee tegelijk lopen door elkaar: de andere pauzeert.",
                    color = Color(0xFFA0A0AA), fontSize = 15.sp, textAlign = TextAlign.Center,
                )
                Spacer(Modifier.height(24.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(16.dp)) {
                    ChoiceButton(a.playing, "Speelt nu") { MediaChoice.choose(context, a.playing) }
                    ChoiceButton(a.wants, "Overschakelen") { MediaChoice.choose(context, a.wants) }
                }
            }
        }
    }
}

@Composable
private fun ChoiceButton(pkg: String, hint: String, onClick: () -> Unit) {
    val icon: ImageVector = if (pkg == MediaChoice.YT_MUSIC) Icons.Filled.MusicNote else Icons.Filled.SmartDisplay
    Column(
        Modifier.width(240.dp).clip(RoundedCornerShape(22.dp))
            .background(Brush.verticalGradient(listOf(Color(0xFF1A0605), Color(0xFF0B0303))))
            .border(1.dp, Color(0x88FF1A12), RoundedCornerShape(22.dp))
            .clickable(onClick = onClick).padding(vertical = 22.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Box(
            Modifier.size(64.dp).clip(RoundedCornerShape(18.dp)).background(Color(0xFFFF1A12)),
            contentAlignment = Alignment.Center,
        ) { Icon(icon, null, tint = Color.White, modifier = Modifier.size(36.dp)) }
        Spacer(Modifier.height(12.dp))
        Text(MediaChoice.label(pkg), color = Color.White, fontSize = 18.sp, fontWeight = FontWeight.SemiBold)
        Text(hint, color = Color(0xFFA0A0AA), fontSize = 13.sp)
    }
}
