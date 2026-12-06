package com.openauto.dash

import androidx.compose.foundation.border
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.unit.dp

/** Astra red, the LED red of the bar, the ball and the Settings app. */
internal val AstraRed = Color(0xFFFF1A12)

/**
 * Astra's LED look for a panel over the map or the dashboard: a red glow
 * around it (a coloured elevation shadow, drawn by the RenderNode, so it
 * costs nothing per frame) and a thin red rim. [strength] 0..1.
 */
internal fun Modifier.ledGlow(shape: Shape, strength: Float = 1f): Modifier {
    val s = strength.coerceIn(0f, 1f) * DashColors.Effects.scale
    if (s <= 0f) return this.border(1.dp, AstraRed.copy(alpha = 0.45f), shape)
    return this
        .shadow((14f * s).dp, shape, clip = false, ambientColor = AstraRed, spotColor = AstraRed)
        .border(1.dp, AstraRed.copy(alpha = 0.35f + 0.35f * s), shape)
}
