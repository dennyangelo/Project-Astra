package com.openauto.dash

import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.SideEffect
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.composed
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.layout.boundsInRoot
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.positionInRoot
import java.util.concurrent.ConcurrentHashMap
import androidx.compose.ui.input.pointer.PointerEventPass
import androidx.compose.ui.input.pointer.pointerInput
import kotlin.math.abs

/**
 * A quick swipe up that starts in the middle of the screen: [onSwipe] (Home → GTA map → album
 * cover → Home). Watched before anything under it gets the touch, and only taken once it really is
 * that swipe: up a quarter of the screen, mostly straight, within [MAX_MS]. Then the rest of the
 * touch is the swipe's (the map under it is told it was cancelled). A sideways drag, a second finger
 * or a slow drag is left alone for whatever is under the finger.
 */
internal fun Modifier.homeSwipeUp(onSwipe: () -> Unit): Modifier = composed {
    val origin = remember { floatArrayOf(0f, 0f) }
    onGloballyPositioned { val p = it.positionInRoot(); origin[0] = p.x; origin[1] = p.y }
        .pointerInput(Unit) { swipeUp(origin, onSwipe) }
}

/**
 * Places where a swipe up is not the screen's: an app shown in a tile (its own scrolling), the map
 * while one looks around on it. Each [noHomeSwipe] puts its bounds (in the window) here.
 */
internal object NoHomeSwipe {
    val zones = ConcurrentHashMap<Any, Rect>()
    /** Which zones count now (a zone keeps its bounds while switched off: its layout need not change). */
    val active = ConcurrentHashMap<Any, Boolean>()
    fun covers(p: Offset): Boolean = zones.entries.any { (k, r) -> active[k] == true && r.contains(p) }
}

/** A swipe up over this is left to it (while [enabled]): see [NoHomeSwipe]. */
internal fun Modifier.noHomeSwipe(enabled: Boolean = true): Modifier = composed {
    val key = remember { Any() }
    DisposableEffect(key) { onDispose { NoHomeSwipe.zones.remove(key); NoHomeSwipe.active.remove(key) } }
    // on every change of [enabled], not only on a new layout (switching to the look-around view
    // changes nothing in the layout: the zone stayed off and a swipe on the map switched the screen)
    SideEffect { NoHomeSwipe.active[key] = enabled }
    onGloballyPositioned { NoHomeSwipe.zones[key] = it.boundsInRoot() }
}

private suspend fun androidx.compose.ui.input.pointer.PointerInputScope.swipeUp(origin: FloatArray, onSwipe: () -> Unit) {
    awaitEachGesture {
        val down = awaitFirstDown(requireUnconsumed = false, pass = PointerEventPass.Initial)
        val w = size.width.toFloat()
        val h = size.height.toFloat()
        val p0 = down.position
        // from the middle: not near the edges (the system's own gestures, the bars, the cards)
        if (p0.x < w * 0.2f || p0.x > w * 0.8f || p0.y < h * 0.3f || p0.y > h * 0.85f) return@awaitEachGesture
        // not over an app in a tile, nor the map one is looking around on
        if (NoHomeSwipe.covers(Offset(p0.x + origin[0], p0.y + origin[1]))) return@awaitEachGesture
        val t0 = down.uptimeMillis
        while (true) {
            val ev = awaitPointerEvent(PointerEventPass.Initial)
            if (ev.changes.size > 1) return@awaitEachGesture
            val c = ev.changes.firstOrNull { it.id == down.id } ?: return@awaitEachGesture
            if (!c.pressed) return@awaitEachGesture
            val dx = c.position.x - p0.x
            val dy = c.position.y - p0.y
            if (c.uptimeMillis - t0 > MAX_MS) return@awaitEachGesture
            if (abs(dx) > w * 0.12f && abs(dx) > -dy) return@awaitEachGesture
            if (-dy > h * 0.22f && abs(dx) < -dy * 0.45f) {
                ev.changes.forEach { it.consume() }
                onSwipe()
                // the rest of this touch belongs to the swipe
                while (true) {
                    val e = awaitPointerEvent(PointerEventPass.Initial)
                    e.changes.forEach { it.consume() }
                    if (e.changes.none { it.pressed }) break
                }
                return@awaitEachGesture
            }
        }
    }
}

private const val MAX_MS = 550L
