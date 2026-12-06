package com.openauto.dash

import android.content.Context
import androidx.annotation.StringRes
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Apps
import androidx.compose.material.icons.filled.DirectionsCar
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.KeyboardArrowDown
import androidx.compose.material.icons.filled.KeyboardArrowUp
import androidx.compose.material.icons.filled.MusicNote
import androidx.compose.material.icons.filled.Phone
import androidx.compose.material.icons.filled.PhoneAndroid
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

/*
 * The side rail's buttons, chosen by the driver (Settings, Dashboard): the
 * home page, the app drawer, the music player, the phone, the phone link
 * (Astra Link) and the OBD adapter, in their order, some of them hidden.
 * Until something is chosen the rail stands as it always did.
 */

/** One button of the rail. Names are persisted: append, never rename. */
enum class RailItem(@StringRes val label: Int, val icon: ImageVector) {
    /** The dashboards' home page. */
    HOME(R.string.dash_page_home, Icons.Filled.Home),
    /** The app drawer. */
    APPS(R.string.dash_all_apps, Icons.Filled.Apps),
    /** The music player used last. */
    MUSIC(R.string.apps_kind_media, Icons.Filled.MusicNote),
    /** The unit's phone screen: calls, messages. */
    PHONE(R.string.settings_section_phone, Icons.Filled.Phone),
    /**
     * The phone link (Astra Link, not Android Auto): looks for the phone
     * chosen under "Choose profile" now, pairs one while none is paired, and
     * opens Settings once the phone is there. Sits between the phone and the
     * car, where the driver reaches for it.
     */
    CONNECT(R.string.phone_connect, Icons.Filled.PhoneAndroid),
    /** The OBD adapter. */
    OBD(R.string.bar_item_obd, Icons.Filled.DirectionsCar)
}

/**
 * The rail's buttons and their order, kept in preferences. Every button is
 * shown until one is taken out; a rail with nothing in it is allowed (the
 * settings can put them back).
 */
internal object RailItems {
    private const val PREFS = "rail_items"
    private const val KEY = "items"

    /** What the rail held before anything was chosen: every button, in the rail's own order. */
    val STARTER = listOf(RailItem.HOME, RailItem.APPS, RailItem.MUSIC, RailItem.PHONE, RailItem.CONNECT, RailItem.OBD)

    private val _items = MutableStateFlow(STARTER)
    val items: StateFlow<List<RailItem>> = _items.asStateFlow()
    private var appContext: Context? = null

    fun setContext(context: Context) {
        if (appContext != null) return
        appContext = context.applicationContext
        val saved = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString(KEY, null)
        // Absent: never chosen, the rail as it was. Empty: nothing left in it, which is a choice too.
        if (saved != null) {
            _items.value = saved.split(',').mapNotNull { n -> RailItem.entries.firstOrNull { it.name == n } }
        }
    }

    /** [list] from now on, in that order. */
    fun set(list: List<RailItem>) {
        _items.value = list
        appContext?.getSharedPreferences(PREFS, Context.MODE_PRIVATE)?.edit()
            ?.putString(KEY, list.joinToString(",") { it.name })?.apply()
    }
}

/**
 * Settings, Dashboard, under Navigation: what the rail holds, in which order.
 * A tap on a button puts it in the rail or takes it out; the arrows move it.
 * Greyed out while the rail itself is off, saying so: ordering buttons that
 * are never drawn helps nobody.
 */
@Composable
internal fun RailItemsSetting(railOn: Boolean) {
    val context = LocalContext.current
    RailItems.setContext(context)
    val list by RailItems.items.collectAsState()
    SettingsSection(stringResource(R.string.settings_rail_items))
    if (!railOn) SwitchHint(stringResource(R.string.rail_items_off))
    SwitchHint(stringResource(R.string.rail_items_hint))
    Spacer(Modifier.height(8.dp))
    // Chosen ones first, in their order, then the rest.
    val all = list + RailItem.entries.filter { it !in list }
    all.forEachIndexed { i, item ->
        val on = i < list.size
        val tap = rememberTapFeedback()
        // The whole row is the switch: a tap on the name hides the button or brings it back.
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(vertical = 2.dp)
                .heightIn(min = DashSize.Touch)
                .clip(DashShape.Medium)
                .background(if (on) DashColors.Accent.copy(alpha = 0.12f) else Color.Transparent)
                .clickable(enabled = railOn, role = Role.Switch) {
                    tap()
                    RailItems.set(if (on) list.filterIndexed { j, _ -> j != i } else list + item)
                }
                .semantics { selected = on }
                .padding(start = 14.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Icon(
                item.icon, contentDescription = null,
                tint = if (on) DashColors.Accent else DashColors.Muted, modifier = Modifier.size(22.dp)
            )
            Spacer(Modifier.width(14.dp))
            Text(
                stringResource(item.label), color = if (on) DashColors.TextPrimary else DashColors.Muted,
                fontWeight = if (on) FontWeight.SemiBold else FontWeight.Normal,
                style = MaterialTheme.typography.bodyLarge, maxLines = 1, overflow = TextOverflow.Ellipsis,
                modifier = Modifier.weight(1f)
            )
            if (on) {
                // An arrow at either end takes the tap and does nothing: left disabled, its
                // tap fell through to the row, and a driver pressing "down" on the last
                // button took that button out of the rail instead.
                val up = railOn && i > 0
                val down = railOn && i < list.size - 1
                IconButton(onClick = { if (up) RailItems.set(list.moved(i, -1)) }, enabled = railOn) {
                    Icon(
                        Icons.Filled.KeyboardArrowUp, contentDescription = stringResource(R.string.bar_items_left),
                        tint = if (up) DashColors.TextSecondary else DashColors.Muted
                    )
                }
                IconButton(onClick = { if (down) RailItems.set(list.moved(i, 1)) }, enabled = railOn) {
                    Icon(
                        Icons.Filled.KeyboardArrowDown, contentDescription = stringResource(R.string.bar_items_right),
                        tint = if (down) DashColors.TextSecondary else DashColors.Muted
                    )
                }
            }
        }
    }
    TextButton(onClick = { RailItems.set(RailItems.STARTER) }, enabled = railOn) {
        Text(stringResource(R.string.bar_items_reset), color = DashColors.AccentInk)
    }
}

/** [this] with the item at [i] moved [by] places. */
private fun List<RailItem>.moved(i: Int, by: Int): List<RailItem> {
    val j = (i + by).coerceIn(0, size - 1)
    if (i == j) return this
    return toMutableList().also { val x = it.removeAt(i); it.add(j, x) }
}
