package com.openauto.dash.companion

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.clickable
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.VolumeDown
import androidx.compose.material.icons.automirrored.filled.VolumeOff
import androidx.compose.material.icons.automirrored.filled.VolumeUp
import androidx.compose.material.icons.filled.Forward10
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.Map
import androidx.compose.material.icons.filled.Pause
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.Replay10
import androidx.compose.material.icons.filled.SettingsRemote
import androidx.compose.material.icons.filled.SkipNext
import androidx.compose.material.icons.filled.SkipPrevious
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Slider
import androidx.compose.material3.SliderDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.scale
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay
import kotlin.math.roundToInt
import kotlin.math.roundToLong

/**
 * The car's remote, like a cast remote: the unit's volume (a slider and
 * steps), its player and its screens, over the link already up. The same
 * buttons are in the link's card in the shade ([LinkService]).
 */
@Composable
internal fun RemoteCard() {
    val status by UnitRemoteControl.status.collectAsState()
    LaunchedEffect(Unit) { UnitRemoteControl.send("STATUS") }
    Panel {
        Column(Modifier.padding(16.dp)) {
            val st = status
            val sourceLabel = when (st?.mediaApp) {
                "youtube" -> stringResource(R.string.remote_casting_youtube)
                "ytmusic" -> stringResource(R.string.remote_casting_ytmusic)
                else -> stringResource(R.string.remote_now_playing)
            }
            CardHeading(
                Icons.Filled.SettingsRemote,
                if (st?.title?.isNotBlank() == true) sourceLabel else stringResource(R.string.remote_volume_unknown),
                st?.let {
                    if (it.muted) stringResource(R.string.remote_muted)
                    else stringResource(R.string.remote_volume, it.volume, it.maxVolume)
                }
            )
            if (st != null && st.title.isNotBlank()) {
                Spacer(Modifier.height(8.dp))
                Column(
                    Modifier
                        .fillMaxWidth()
                        .background(Color(0xFF0B0303), RoundedCornerShape(10.dp))
                        .border(1.dp, CompanionColors.Red.copy(alpha = 0.35f), RoundedCornerShape(10.dp))
                        .padding(horizontal = 12.dp, vertical = 10.dp)
                ) {
                    Text(
                        st.title,
                        color = Color.White,
                        style = MaterialTheme.typography.titleSmall,
                        fontWeight = FontWeight.SemiBold,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                    if (st.artist.isNotBlank()) {
                        Text(
                            st.artist,
                            color = CompanionColors.Muted,
                            style = MaterialTheme.typography.bodySmall,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                    }
                    if (st.durationMs > 0L) {
                        var livePosMs by remember(st.title, st.positionMs, st.playing) { mutableLongStateOf(st.positionMs) }
                        var draggingMs by remember(st.title) { mutableLongStateOf(-1L) }
                        LaunchedEffect(st.positionMs, st.playing, st.durationMs) {
                            livePosMs = st.positionMs.coerceIn(0L, st.durationMs)
                            while (st.playing && livePosMs < st.durationMs) {
                                delay(1000L)
                                livePosMs = (livePosMs + 1000L).coerceAtMost(st.durationMs)
                            }
                        }
                        val shownMs = if (draggingMs >= 0L) draggingMs else livePosMs
                        Spacer(Modifier.height(4.dp))
                        Slider(
                            value = shownMs.toFloat(),
                            onValueChange = { draggingMs = it.roundToLong().coerceIn(0L, st.durationMs) },
                            onValueChangeFinished = {
                                if (draggingMs >= 0L) UnitRemoteControl.seekTo(draggingMs)
                                draggingMs = -1L
                            },
                            valueRange = 0f..st.durationMs.toFloat(),
                            colors = SliderDefaults.colors(
                                thumbColor = CompanionColors.Red,
                                activeTrackColor = CompanionColors.Red,
                                inactiveTrackColor = CompanionColors.SurfaceHigh
                            )
                        )
                        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                            Text(formatClockMs(shownMs), color = CompanionColors.Muted, fontSize = 11.sp)
                            Text(formatClockMs(st.durationMs), color = CompanionColors.Muted, fontSize = 11.sp)
                        }
                    }
                }
            }
            Spacer(Modifier.height(10.dp))
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                RemoteButton(Icons.Filled.SkipPrevious, stringResource(R.string.remote_prev)) { UnitRemoteControl.send("PREVIOUS") }
                RemoteButton(Icons.Filled.Replay10, stringResource(R.string.remote_seek_back)) { UnitRemoteControl.send("SEEK_BACK") }
                RemoteButton(
                    if (st?.playing == true) Icons.Filled.Pause else Icons.Filled.PlayArrow,
                    stringResource(if (st?.playing == true) R.string.remote_pause else R.string.remote_play),
                    big = true
                ) { UnitRemoteControl.send("PLAY_PAUSE") }
                RemoteButton(Icons.Filled.Forward10, stringResource(R.string.remote_seek_forward)) { UnitRemoteControl.send("SEEK_FORWARD") }
                RemoteButton(Icons.Filled.SkipNext, stringResource(R.string.remote_next)) { UnitRemoteControl.send("NEXT") }
            }
            if (st != null && st.maxVolume > 0) {
                var dragging by remember { mutableFloatStateOf(-1f) }
                val shown = if (dragging >= 0f) dragging else st.volume.toFloat()
                Spacer(Modifier.height(6.dp))
                Slider(
                    value = shown,
                    onValueChange = { dragging = it },
                    onValueChangeFinished = {
                        UnitRemoteControl.send("VOLUME_SET", dragging.roundToInt())
                        dragging = -1f
                    },
                    valueRange = 0f..st.maxVolume.toFloat(),
                    steps = (st.maxVolume - 1).coerceAtLeast(0),
                    colors = SliderDefaults.colors(
                        thumbColor = CompanionColors.Red, activeTrackColor = CompanionColors.Red,
                        inactiveTrackColor = CompanionColors.SurfaceHigh,
                        activeTickColor = Color.Transparent, inactiveTickColor = Color.Transparent
                    )
                )
            }
            Spacer(Modifier.height(8.dp))
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                RemotePill(Icons.AutoMirrored.Filled.VolumeDown, stringResource(R.string.remote_vol_down), Modifier.weight(1f)) { UnitRemoteControl.send("VOLUME_DOWN") }
                RemotePill(Icons.AutoMirrored.Filled.VolumeOff, stringResource(R.string.remote_mute), Modifier.weight(1f)) { UnitRemoteControl.send("MUTE") }
                RemotePill(Icons.AutoMirrored.Filled.VolumeUp, stringResource(R.string.remote_vol_up), Modifier.weight(1f)) { UnitRemoteControl.send("VOLUME_UP") }
            }
            Spacer(Modifier.height(8.dp))
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                RemotePill(Icons.Filled.Home, stringResource(R.string.remote_home), Modifier.weight(1f)) { UnitRemoteControl.send("HOME") }
                RemotePill(Icons.Filled.Map, stringResource(R.string.remote_map), Modifier.weight(1f)) { UnitRemoteControl.send("MAP") }
            }
        }
    }
}

private fun formatClockMs(ms: Long): String {
    val totalSec = (ms / 1000L).coerceAtLeast(0L)
    val h = totalSec / 3600L
    val m = (totalSec % 3600L) / 60L
    val s = totalSec % 60L
    return if (h > 0L) "%d:%02d:%02d".format(h, m, s) else "%d:%02d".format(m, s)
}

/** A round button that dips when pressed and glows red. */
@Composable
private fun RemoteButton(icon: ImageVector, label: String, big: Boolean = false, onClick: () -> Unit) {
    val source = remember { MutableInteractionSource() }
    val pressed by source.collectIsPressedAsState()
    val scale by animateFloatAsState(if (pressed) 0.88f else 1f, spring(dampingRatio = 0.5f, stiffness = 900f), label = "press")
    val size = if (big) 64.dp else 52.dp
    Box(
        Modifier
            .scale(scale)
            .shadow(if (big) 14.dp else 8.dp, CircleShape, ambientColor = CompanionColors.Red, spotColor = CompanionColors.Red)
            .size(size)
            .background(if (big) CompanionColors.Red else Color(0xFF0B0303), CircleShape)
            .border(1.dp, CompanionColors.Red.copy(alpha = 0.7f), CircleShape)
            .clickable(interactionSource = source, indication = null, onClick = onClick),
        contentAlignment = Alignment.Center
    ) { Icon(icon, contentDescription = label, tint = Color.White, modifier = Modifier.size(if (big) 34.dp else 26.dp)) }
}

@Composable
private fun RemotePill(icon: ImageVector, label: String, modifier: Modifier, onClick: () -> Unit) {
    val source = remember { MutableInteractionSource() }
    val pressed by source.collectIsPressedAsState()
    val scale by animateFloatAsState(if (pressed) 0.94f else 1f, spring(dampingRatio = 0.55f, stiffness = 900f), label = "press")
    Row(
        modifier
            .scale(scale)
            .background(Color(0xFF0B0303), CircleShape)
            .border(1.dp, CompanionColors.Red.copy(alpha = 0.55f), CircleShape)
            .clickable(interactionSource = source, indication = null, onClick = onClick)
            .padding(vertical = 10.dp),
        horizontalArrangement = Arrangement.Center,
        verticalAlignment = Alignment.CenterVertically
    ) {
        Icon(icon, contentDescription = null, tint = Color.White, modifier = Modifier.size(18.dp))
        Spacer(Modifier.size(6.dp))
        Text(label, color = Color.White, fontSize = 13.sp)
    }
}
