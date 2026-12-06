package com.openauto.dash.companion

import android.app.PendingIntent
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.graphics.drawable.Icon
import android.os.Build
import android.service.quicksettings.Tile
import android.service.quicksettings.TileService
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.launch

/**
 * Astra Link in the phone's quick settings, the row Wi-Fi and Bluetooth are in: the one place
 * a phone lets an app put something of its own beside those two, and where a driver looks
 * anyway. The tile says what the link is doing and opens the companion.
 *
 * The link's own card is in the shade ([LinkService]); on Android 16 it may be promoted to the
 * status bar, which puts the car's icon next to the Wi-Fi one for good. That is the system's
 * call, so the tile is the part that is always there.
 */
class AstraLinkTile : TileService() {
    /** Follows the link while the shade is open; the tile is only ours to draw then. */
    private var scope: CoroutineScope? = null

    override fun onStartListening() {
        super.onStartListening()
        show(LinkServer.state.value)
        scope?.cancel()
        val job = CoroutineScope(SupervisorJob() + Dispatchers.Main)
        scope = job
        job.launch { LinkServer.state.collect { show(it) } }
    }

    override fun onStopListening() {
        scope?.cancel()
        scope = null
        super.onStopListening()
    }

    /** A tap opens the companion: pairing, setup and the tools are all there, none of them here. */
    override fun onClick() {
        val open = Intent(this, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.UPSIDE_DOWN_CAKE) {
            val pending = PendingIntent.getActivity(
                this, 0, open, PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
            )
            startActivityAndCollapse(pending)
        } else {
            @Suppress("DEPRECATION")
            startActivityAndCollapse(open)
        }
    }

    private fun show(state: LinkState) {
        val tile = qsTile ?: return
        val sharing = PairedUnits.isEnabled(this)
        tile.state = when {
            !sharing -> Tile.STATE_INACTIVE
            state is LinkState.Connected -> Tile.STATE_ACTIVE
            state is LinkState.Unavailable -> Tile.STATE_UNAVAILABLE
            else -> Tile.STATE_INACTIVE
        }
        tile.label = getString(R.string.app_name)
        // The line under the name, as the shade's card has it: the same words for the same state.
        tile.subtitle = when {
            !sharing -> getString(R.string.status_off)
            state is LinkState.Connected -> getString(R.string.status_connected, state.unitName)
            state is LinkState.Unavailable -> getString(R.string.status_unavailable)
            else -> getString(R.string.status_waiting)
        }
        tile.icon = Icon.createWithResource(this, R.drawable.ic_stat_link)
        tile.updateTile()
    }

    companion object {
        /** The link changed while the tile was not listening: it looks again next time it is on screen. */
        fun refresh(context: Context) {
            runCatching {
                TileService.requestListeningState(context, ComponentName(context, AstraLinkTile::class.java))
            }
        }
    }
}
