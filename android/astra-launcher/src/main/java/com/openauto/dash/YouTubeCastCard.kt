package com.openauto.dash

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Cast
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay

/**
 * The cast receiver in the settings: on/off, whether a phone is connected, and the TV code for
 * "Link with TV code" in YouTube (asked again every few minutes while this shows: a code lasts minutes).
 */
@Composable
internal fun YouTubeCastCard(enabledHere: Boolean = true) {
    val context = LocalContext.current
    var on by remember(enabledHere) { mutableStateOf(YouTubeCast.enabled(context)) }
    val remote by YouTubeCast.remote.collectAsState()
    val code by YouTubeCast.code.collectAsState()
    SettingsToggle(
        Icons.Filled.Cast,
        "Cast vanaf YouTube / YouTube Music",
        if (remote != null) "Verbonden met $remote. Wat je cast speelt hier af."
        else "Astra staat in de cast-knop van YouTube en YouTube Music (zelfde wifi). Vervangt het automatisch overnemen via de Link-app.",
        on,
        enabled = enabledHere
    ) { on = it; YouTubeCast.setEnabled(context, it) }
    if (on && remote == null) {
        LaunchedEffect(Unit) {
            while (true) {
                YouTubeCast.refreshCode()
                delay(4 * 60_000L)
            }
        }
        Column(Modifier.padding(start = 64.dp, end = 16.dp, bottom = 10.dp)) {
            Text("Of in YouTube: Instellingen → Op tv bekijken → Koppelen met tv-code", color = DashColors.Muted, fontSize = 12.sp)
            Text(
                if (code.isNotEmpty()) YouTubeLounge.prettyCode(code) else "tv-code ophalen…",
                color = Color.White, fontSize = 22.sp, fontWeight = FontWeight.Bold, modifier = Modifier.padding(top = 4.dp)
            )
        }
    }
}
