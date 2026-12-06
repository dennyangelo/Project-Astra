package com.openauto.dash

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.DrawScope
import com.openauto.dash.vehicle.Indicators
import com.openauto.dash.vehicle.K
import com.openauto.dash.vehicle.Vehicle
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.distinctUntilChanged
import kotlinx.coroutines.flow.map

private const val TURN_GLOW_MAX_METERS = 450
private const val TURN_SEGMENTS = 9
private const val TURN_CHASE_STEP_MS = 90L
private const val TURN_CHASE_CYCLE_MS = 900L
private val ASTRA_RED = Color(0xFFFF1A12)

internal data class MapEdgeSignalState(
    val left: Boolean = false,
    val right: Boolean = false,
    val indicatorLeft: Boolean = false,
    val indicatorRight: Boolean = false
) {
    val any: Boolean get() = left || right
}

internal fun resolveMapEdgeSignals(
    nav: NavState?,
    shadow: NavState?,
    indicators: Indicators?,
    lights: Collection<CarLight>?
): MapEdgeSignalState {
    val hazard = lights != null && CarLight.HAZARD in lights
    val indL = hazard || indicators?.left == true
    val indR = hazard || indicators?.right == true
    val turnNav = nav?.takeIf { it.active } ?: shadow?.takeIf { it.active }
    val metres = turnNav?.let { NowRules.metres(it.distance) }
    val navSide = turnNav?.let {
        val s = it.turnSide()
        if (s != TurnSide.AHEAD && (metres == null || metres in 0..TURN_GLOW_MAX_METERS)) s else null
    }
    return MapEdgeSignalState(
        left = indL || navSide == TurnSide.LEFT,
        right = indR || navSide == TurnSide.RIGHT,
        indicatorLeft = indL,
        indicatorRight = indR
    )
}

@Composable
internal fun rememberMapEdgeSignals(): MapEdgeSignalState {
    val flow = remember {
        combine(
            NavDirections.state,
            ShadowRoute.turn,
            Vehicle.bus.value(K.INDICATORS).map { it },
            Vehicle.bus.value(K.LIGHTS).map { it }
        ) { nav, shadow, ind, lights ->
            resolveMapEdgeSignals(nav, shadow, ind, lights)
        }.distinctUntilChanged()
    }
    val initial = remember {
        resolveMapEdgeSignals(
            NavDirections.state.value,
            ShadowRoute.turn.value,
            Vehicle.bus.now(K.INDICATORS),
            Vehicle.bus.now(K.LIGHTS)
        )
    }
    return flow.collectAsState(initial = initial).value
}

/**
 * Original glowing red left/right edge blinker and maneuver bars over MapLibre.
 * Draws zero frames and allocates nothing when both sides are inactive.
 */
@Composable
internal fun MapTurnGlowOverlay(modifier: Modifier = Modifier) {
    val signals = rememberMapEdgeSignals()
    if (!signals.any) return
    val tick by rememberWallClock(TURN_CHASE_STEP_MS)
    val phase = ((tick % TURN_CHASE_CYCLE_MS).toFloat() / TURN_CHASE_CYCLE_MS)

    Canvas(modifier = modifier.fillMaxSize()) {
        if (signals.left) drawTurnGlowSide(isLeft = true, isIndicator = signals.indicatorLeft, phase = phase)
        if (signals.right) drawTurnGlowSide(isLeft = false, isIndicator = signals.indicatorRight, phase = phase)
    }
}

private fun DrawScope.drawTurnGlowSide(isLeft: Boolean, isIndicator: Boolean, phase: Float) {
    val w = size.width
    val h = size.height
    val dp = density
    val segW = 5.5f * dp
    val gap = 6f * dp
    val totalH = (h * 0.62f).coerceIn(100f * dp, h - 24f * dp)
    val top = (h - totalH) / 2f
    val segH = ((totalH - gap * (TURN_SEGMENTS - 1)) / TURN_SEGMENTS).coerceAtLeast(4f * dp)
    val corner = CornerRadius(segW / 2f)
    val bloomW = (w * 0.14f).coerceIn(28f * dp, 64f * dp)

    val bloomBrush = if (isLeft) {
        Brush.horizontalGradient(
            0f to ASTRA_RED.copy(alpha = 0.36f),
            0.45f to ASTRA_RED.copy(alpha = 0.12f),
            1f to Color.Transparent,
            startX = 0f,
            endX = bloomW
        )
    } else {
        Brush.horizontalGradient(
            0f to Color.Transparent,
            0.55f to ASTRA_RED.copy(alpha = 0.12f),
            1f to ASTRA_RED.copy(alpha = 0.36f),
            startX = w - bloomW,
            endX = w
        )
    }
    drawRect(
        brush = bloomBrush,
        topLeft = Offset(if (isLeft) 0f else w - bloomW, 0f),
        size = Size(bloomW, h)
    )

    val x = if (isLeft) 4f * dp else w - 4f * dp - segW
    for (i in 0 until TURN_SEGMENTS) {
        val y = top + i * (segH + gap)
        val lit = if (isIndicator) phase < 0.55f else glyphChaseLit(i, phase)
        if (lit) {
            for (k in 1..3) {
                val g = k * 3.5f * dp
                drawRoundRect(
                    ASTRA_RED.copy(alpha = 0.28f / k),
                    Offset(x - g, y - g),
                    Size(segW + 2f * g, segH + 2f * g),
                    CornerRadius(corner.x + g)
                )
            }
            drawRoundRect(ASTRA_RED, Offset(x, y), Size(segW, segH), corner)
        } else {
            drawRoundRect(ASTRA_RED.copy(alpha = 0.14f), Offset(x, y), Size(segW, segH), corner)
        }
    }
}
