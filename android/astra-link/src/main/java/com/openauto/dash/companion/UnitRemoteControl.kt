package com.openauto.dash.companion

import com.openauto.dash.link.UnitControl
import com.openauto.dash.link.UnitStatus
import kotlinx.coroutines.flow.MutableStateFlow

/**
 * The phone as the car's remote: the buttons in the link's card and on the
 * Remote screen send [UnitControl]; the car answers with its volume
 * ([UnitStatus]), shown in the card. Instant over the link already up, the
 * way a cast remote is: nothing to pair or pick.
 */
object UnitRemoteControl {
    /** The car's volume as it last said; null while not linked. */
    val status = MutableStateFlow<UnitStatus?>(null)

    fun send(action: String, value: Int = 0) {
        val a = UnitControl.Action.entries.firstOrNull { it.name == action } ?: return
        LinkServer.send(UnitControl(a, value))
    }

    fun seekTo(positionMs: Long) {
        LinkServer.send(UnitControl(UnitControl.Action.SEEK_TO, positionMs = positionMs.coerceAtLeast(0L)))
    }
}
