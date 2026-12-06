package com.openauto.dash

import android.content.Intent
import android.graphics.drawable.Icon
import android.service.quicksettings.Tile
import android.service.quicksettings.TileService

/*
 * Astra's own tiles in the head unit's quick settings (swipe down), on the
 * second page: the Settings app, the bottom bar's auto-hide and the bar's
 * visualizer look. The bar switches are the same Settings.Global keys the
 * Settings app and the LSPosed module use (UnitBarFx).
 */

/** Opens Astra's Settings app. */
class AstraSettingsTile : TileService() {
    override fun onStartListening() {
        qsTile?.apply {
            state = Tile.STATE_ACTIVE
            label = "Astra Settings"
            icon = Icon.createWithResource(this@AstraSettingsTile, R.drawable.ic_qs_astra_settings)
            updateTile()
        }
    }

    override fun onClick() {
        val i = Intent(this, AllSettingsActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        startActivityAndCollapse(i)
    }
}

/** The bottom bar hides by itself (on) or stays (off). */
class BarAutoHideTile : TileService() {
    private fun on() = UnitBarFx.get(this, UnitBarFx.IMMERSIVE, 0) != 0

    private fun show() {
        qsTile?.apply {
            state = if (on()) Tile.STATE_ACTIVE else Tile.STATE_INACTIVE
            label = "Bar auto-hide"
            icon = Icon.createWithResource(this@BarAutoHideTile, R.drawable.ic_qs_bar_hide)
            updateTile()
        }
    }

    override fun onStartListening() = show()

    override fun onClick() {
        UnitBarFx.put(this, UnitBarFx.IMMERSIVE, if (on()) 0 else 1)
        show()
    }
}

/** Steps through the bar visualizer's looks. */
class VisualizerStyleTile : TileService() {
    private val names = listOf("Stock", "LED", "Wave", "Mirror", "Plasma", "Dots")

    private fun show() {
        val s = UnitBarFx.get(this, UnitBarFx.STYLE, 1).coerceIn(0, names.size - 1)
        qsTile?.apply {
            state = if (s == 0) Tile.STATE_INACTIVE else Tile.STATE_ACTIVE
            label = "Visualizer: " + names[s]
            icon = Icon.createWithResource(this@VisualizerStyleTile, R.drawable.ic_qs_visualizer)
            updateTile()
        }
    }

    override fun onStartListening() = show()

    override fun onClick() {
        val s = UnitBarFx.get(this, UnitBarFx.STYLE, 1)
        UnitBarFx.put(this, UnitBarFx.STYLE, (s + 1) % names.size)
        show()
    }
}
