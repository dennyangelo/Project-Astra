package com.openauto.dash

import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.ui.Modifier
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
internal fun Modifier.homeSwipeUp(onSwipe: () -> Unit): Modifier = pointerInput(Unit) {
    awaitEachGesture {
        val down = awaitFirstDown(requireUnconsumed = false, pass = PointerEventPass.Initial)
        val w = size.width.toFloat()
        val h = size.height.toFloat()
        val p0 = down.position
        // from the middle: not near the edges (the system's own gestures, the bars, the cards)
        if (p0.x < w * 0.2f || p0.x > w * 0.8f || p0.y < h * 0.3f || p0.y > h * 0.85f) return@awaitEachGesture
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
