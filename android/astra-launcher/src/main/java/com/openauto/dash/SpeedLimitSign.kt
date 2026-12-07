package com.openauto.dash

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/**
 * The speed allowed where the car is, as the road sign (white disc, red ring), over a map or a
 * video: the home tile's map, the full map, the GTA circle, the full-screen video. Nothing while the
 * limit is not known. Reads the road while it shows ([SpeedLimit] counts who listens).
 */
@Composable
internal fun SpeedLimitSign(modifier: Modifier = Modifier, size: Dp = 46.dp) {
    val context = LocalContext.current
    DisposableEffect(Unit) {
        SpeedLimit.start(context)
        onDispose { SpeedLimit.stop() }
    }
    val limit by SpeedLimit.limit.collectAsState()
    AnimatedVisibility(visible = limit != null, enter = fadeIn(), exit = fadeOut(), modifier = modifier) {
        val kmh = limit ?: 0
        Box(
            Modifier
                .size(size)
                .background(Color.White, CircleShape)
                .border(size * 0.12f, Color(0xFFD7141A), CircleShape),
            contentAlignment = Alignment.Center
        ) {
            Text(
                kmh.toString(),
                color = Color.Black,
                fontWeight = FontWeight.Black,
                fontSize = (size.value * if (kmh >= 100) 0.32f else 0.4f).sp
            )
        }
    }
}
