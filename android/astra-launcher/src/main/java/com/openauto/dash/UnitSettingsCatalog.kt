package com.openauto.dash

import android.content.Context
import android.provider.Settings
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AcUnit
import androidx.compose.material.icons.filled.AccessTime
import androidx.compose.material.icons.filled.Brightness6
import androidx.compose.material.icons.filled.CameraAlt
import androidx.compose.material.icons.filled.DirectionsCar
import androidx.compose.material.icons.filled.DoorFront
import androidx.compose.material.icons.filled.Flip
import androidx.compose.material.icons.filled.RecordVoiceOver
import androidx.compose.material.icons.filled.Sensors
import androidx.compose.material.icons.filled.Speed
import androidx.compose.material.icons.filled.SwapHoriz
import androidx.compose.material.icons.filled.Thermostat
import androidx.compose.material.icons.filled.Timeline
import androidx.compose.material.icons.filled.Tune
import androidx.compose.material.icons.filled.VolumeUp
import androidx.compose.material.icons.filled.Warning
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

/*
 * The head unit's own switches (the QF car app "MyCar" com.qf.vehicle, the car
 * settings com.qf.carsettings, the reverse camera com.qf.backcar), shown in the
 * Settings app as plain on/off rows with what each one does. They live in
 * Android's settings tables; the QF apps read them from there. A System key
 * that is not public can only be written as root, so a write falls back to
 * `settings put` through su.
 */

internal enum class Table { SYSTEM, GLOBAL }

/**
 * One switch. [inverted]: the key says "not show" (1 = hidden) while the row
 * says "show", so on = 0.
 */
internal class UnitSwitch(
    val table: Table,
    val key: String,
    val icon: ImageVector,
    val title: String,
    val detail: String,
    val inverted: Boolean = false
)

internal object UnitSettingsCatalog {

    val carPopups = listOf(
        UnitSwitch(Table.SYSTEM, "KeyDoorNotShow", Icons.Filled.DoorFront, "Door pop-up",
            "Shows the car with the open door when a door opens. Off: no pop-up from the unit's car app (Astra's own 3D pop-up is set under Astra › Alerts).", inverted = true),
        UnitSwitch(Table.SYSTEM, "KeyDoorVoiceWarning", Icons.Filled.RecordVoiceOver, "Door voice warning",
            "Says that a door is open, as well as showing it."),
        UnitSwitch(Table.SYSTEM, "KeyDoorNotAutoClose", Icons.Filled.DoorFront, "Keep door pop-up open",
            "On: the door pop-up stays until you close it. Off: it goes away by itself after a few seconds."),
        UnitSwitch(Table.SYSTEM, "KeyBonnetNotShow", Icons.Filled.DirectionsCar, "Show bonnet",
            "Includes the bonnet (hood) in the door pop-up.", inverted = true),
        UnitSwitch(Table.SYSTEM, "KeyTailgateNotShow", Icons.Filled.DirectionsCar, "Show tailgate",
            "Includes the boot lid / tailgate in the door pop-up.", inverted = true),
        UnitSwitch(Table.SYSTEM, "KeyRearDoorNotShow", Icons.Filled.DoorFront, "Show rear doors",
            "Includes the rear doors in the door pop-up. Off for a 3-door car.", inverted = true),
        UnitSwitch(Table.SYSTEM, "KeyFrontDoorStateExchange", Icons.Filled.SwapHoriz, "Swap front doors",
            "Swaps left and right front door, for when the car box reports them the wrong way round."),
        UnitSwitch(Table.SYSTEM, "KeyBackDoorStateExchange", Icons.Filled.SwapHoriz, "Swap rear doors",
            "Swaps left and right rear door, for when the car box reports them the wrong way round."),
        UnitSwitch(Table.SYSTEM, "KeySafeBeltTip", Icons.Filled.Warning, "Seat belt reminder",
            "Shows a warning when the driver's seat belt is not fastened."),
        UnitSwitch(Table.SYSTEM, "KeySafeBeltVoiceWarning", Icons.Filled.RecordVoiceOver, "Seat belt voice warning",
            "Says the seat belt warning out loud as well.")
    )

    val carClimate = listOf(
        UnitSwitch(Table.SYSTEM, "KeyAcPopupWindow", Icons.Filled.AcUnit, "Climate pop-up",
            "Shows the climate panel when you change temperature, fan or air direction on the car's own buttons."),
        UnitSwitch(Table.SYSTEM, "KeyAcPopupWindowWhenCycleStateChanged", Icons.Filled.AcUnit, "Pop-up on recirculation",
            "Also shows the climate panel when recirculation is switched on or off."),
        UnitSwitch(Table.SYSTEM, "KeyLeftRightTempExchange", Icons.Filled.SwapHoriz, "Swap left / right temperature",
            "Swaps the driver and passenger temperature shown, for right-hand drive or a box that reports them reversed."),
        UnitSwitch(Table.SYSTEM, "KeyEnviromentTemp", Icons.Filled.Thermostat, "Outside temperature",
            "Shows the outside temperature the car reports."),
        UnitSwitch(Table.SYSTEM, "car_config_air_temp_unit_fahrenheit", Icons.Filled.Thermostat, "Fahrenheit",
            "Shows temperatures in °F instead of °C.")
    )

    val carGeneral = listOf(
        UnitSwitch(Table.SYSTEM, "KeyHostCarTimeSync", Icons.Filled.AccessTime, "Take the time from the car",
            "Sets the unit's clock from the car's clock."),
        UnitSwitch(Table.SYSTEM, "KeyControlAndroidVolume", Icons.Filled.VolumeUp, "Car volume controls the unit",
            "The car's volume buttons / knob change the unit's (Android) volume."),
        UnitSwitch(Table.SYSTEM, "KeyCarInfoEnable", Icons.Filled.DirectionsCar, "Car info page",
            "Shows the car info page (doors, trip data) in the unit's car app."),
        UnitSwitch(Table.SYSTEM, "KeyCarTpmsEnable", Icons.Filled.Speed, "Tyre pressure page",
            "Shows tyre pressures from the car (TPMS) in the car app."),
        UnitSwitch(Table.SYSTEM, "can_config_tpms_voice_alarm", Icons.Filled.RecordVoiceOver, "Tyre pressure voice alarm",
            "Says it out loud when a tyre pressure is too low or too high."),
        UnitSwitch(Table.SYSTEM, "can_config_tpms_self_alarm", Icons.Filled.Warning, "Tyre pressure pop-up",
            "Shows a warning on screen when a tyre pressure is out of range."),
        UnitSwitch(Table.SYSTEM, "KeySwcStudyEnable", Icons.Filled.Tune, "Steering wheel key learning",
            "Allows learning the steering wheel buttons (Car › Steering wheel keys)."),
        UnitSwitch(Table.SYSTEM, "KeyIgnoreCanmcuUpdate", Icons.Filled.Warning, "Ignore car box updates",
            "Does not offer firmware updates for the CAN box.")
    )

    val camera = listOf(
        UnitSwitch(Table.GLOBAL, "KeyTrackSwitch", Icons.Filled.Timeline, "Guide lines",
            "Draws the parking guide lines on the reverse camera."),
        UnitSwitch(Table.GLOBAL, "KeyTrackReverse", Icons.Filled.Flip, "Mirror guide lines",
            "Flips the guide lines left/right, for a camera that is mounted mirrored."),
        UnitSwitch(Table.GLOBAL, "KeyBackcarRadarSwitch", Icons.Filled.Sensors, "Parking sensors on camera",
            "Shows the car's parking sensor distances over the reverse camera picture."),
        UnitSwitch(Table.GLOBAL, "KeyRunningRadarSwitch", Icons.Filled.Sensors, "Parking sensors while driving",
            "Also shows the parking sensors when driving forward slowly (front sensors)."),
        UnitSwitch(Table.SYSTEM, "can_backcar_sound_park_switch", Icons.Filled.VolumeUp, "Lower sound when reversing",
            "Turns music down while the reverse camera is on, so you hear the sensors."),
        UnitSwitch(Table.GLOBAL, "KeyFullscreenBackcar", Icons.Filled.CameraAlt, "Full screen camera",
            "Shows the reverse camera over the whole screen instead of half."),
        UnitSwitch(Table.GLOBAL, "KeyCameraQuitDelay", Icons.Filled.AccessTime, "Keep camera a moment",
            "Keeps the camera on for a few seconds after leaving reverse gear."),
        UnitSwitch(Table.GLOBAL, "KeyForwardGearTrackEnable", Icons.Filled.Timeline, "Front camera lines",
            "Shows guide lines on the front camera too."),
        UnitSwitch(Table.GLOBAL, "KeyRightCameraSwith", Icons.Filled.CameraAlt, "Side camera on indicator",
            "Shows the right side camera when you indicate right."),
        UnitSwitch(Table.GLOBAL, "KeyBsdSwitchEnable", Icons.Filled.Warning, "Blind spot warning",
            "Warns for a vehicle in the blind spot (with a blind spot camera / sensor)."),
        UnitSwitch(Table.GLOBAL, "KeyBsdImageWarningEnable", Icons.Filled.Warning, "Blind spot on screen",
            "Shows the blind spot warning on screen."),
        UnitSwitch(Table.GLOBAL, "KeyBsdBeepWarningEnable", Icons.Filled.VolumeUp, "Blind spot beep",
            "Beeps for the blind spot warning.")
    )

    val display = listOf(
        UnitSwitch(Table.SYSTEM, "dim_screen", Icons.Filled.Brightness6, "Dim with headlights",
            "Dims the screen when the car's headlights are on (night brightness)."),
        UnitSwitch(Table.SYSTEM, "accelerometer_rotation", Icons.Filled.Flip, "Auto-rotate",
            "Lets apps turn with the screen's position sensor. Usually off in a car."),
        UnitSwitch(Table.SYSTEM, "sound_effects_enabled", Icons.Filled.VolumeUp, "Touch sounds",
            "Plays a click on every tap.")
    )

    fun read(c: Context, s: UnitSwitch): Boolean? = runCatching {
        val r = c.contentResolver
        val v = when (s.table) {
            Table.SYSTEM -> Settings.System.getString(r, s.key)
            Table.GLOBAL -> Settings.Global.getString(r, s.key)
        }?.trim()?.toIntOrNull() ?: return null
        (v != 0) != s.inverted
    }.getOrNull()

    /** Writes the switch; true when the value stuck. */
    fun write(c: Context, s: UnitSwitch, on: Boolean): Boolean {
        val v = if (on != s.inverted) 1 else 0
        val r = c.contentResolver
        val api = runCatching {
            when (s.table) {
                Table.SYSTEM -> Settings.System.putInt(r, s.key, v)
                Table.GLOBAL -> Settings.Global.putInt(r, s.key, v)
            }
        }.getOrDefault(false)
        if (!api) {
            val table = if (s.table == Table.SYSTEM) "system" else "global"
            runCatching { RootShell.su("settings put $table ${s.key} $v", 10) }
        }
        return read(c, s) == on
    }
}

/** A titled card of the unit's switches; keys the unit does not have are left out. */
@Composable
internal fun UnitSwitchCard(title: String, switches: List<UnitSwitch>) {
    val context = LocalContext.current
    val shown = remember(switches) { switches.filter { UnitSettingsCatalog.read(context, it) != null } }
    if (shown.isEmpty()) return
    Text(
        title.uppercase(), color = Color(0xFFFF1A12), fontSize = 12.sp, fontWeight = FontWeight.SemiBold, letterSpacing = 1.2.sp,
        modifier = Modifier.padding(start = 6.dp, top = 8.dp, bottom = 8.dp)
    )
    Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(20.dp)).background(Color(0xFF0B0B0D))) {
        shown.forEachIndexed { i, s ->
            if (i > 0) Box(Modifier.fillMaxWidth().padding(start = 64.dp).height(1.dp).background(Color(0xFF1A1A1E)))
            var on by remember { mutableStateOf(UnitSettingsCatalog.read(context, s) == true) }
            var busy by remember { mutableStateOf(false) }
            val scope = rememberCoroutineScope()
            SettingsToggle(s.icon, s.title, s.detail, on, enabled = !busy) { want ->
                busy = true
                on = want
                scope.launch {
                    val ok = withContext(Dispatchers.IO) { UnitSettingsCatalog.write(context, s, want) }
                    if (!ok) on = UnitSettingsCatalog.read(context, s) == true
                    busy = false
                }
            }
        }
    }
    Spacer(Modifier.height(14.dp))
}
