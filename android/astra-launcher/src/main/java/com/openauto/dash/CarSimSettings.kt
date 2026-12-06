package com.openauto.dash

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AcUnit
import androidx.compose.material.icons.filled.AirlineSeatReclineNormal
import androidx.compose.material.icons.filled.FlashlightOn
import androidx.compose.material.icons.filled.Key
import androidx.compose.material.icons.filled.LocalParking
import androidx.compose.material.icons.filled.Science
import androidx.compose.material.icons.filled.StopCircle
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlin.math.roundToInt

/**
 * Settings → Car simulator: every signal Astra reads from the car, set by hand. While it is on,
 * all of Astra takes it for the car (Astra Drive shows a red SIM badge); off, the real car is back.
 */
@Composable
internal fun CarSimSettingsPane() {
    val s by CarSim.state.collectAsState()
    val set = CarSim::update

    DSection("Simulator")
    DCard {
        SettingsToggle(
            Icons.Filled.Science, "Simulate the car",
            if (s.on) "On: Astra follows these controls instead of the car (the map shows SIM). It switches itself off after 20 minutes."
            else "Test everything that reacts to the car (Astra Drive, the door, belt and park scenes, the tiles) without the car doing it.",
            s.on
        ) { on -> set { it.copy(on = on) } }
    }
    if (!s.on) {
        Text("Switch the simulator on to set the car.", color = DTextLo, fontSize = 12.sp, modifier = Modifier.padding(6.dp))
        return
    }

    DSection("Engine & gear")
    DCard {
        SettingsToggle(Icons.Filled.Key, "Ignition", "Off plays the engine-off scene in Astra Drive.", s.ignition) { v -> set { it.copy(ignition = v) } }
        SimChips("Gear", CarSim.Shift.entries, s.gear, { it.label }) { v -> set { it.copy(gear = v) } }
        DSlider("Speed", "The car's own speed (the belt reminder and the camera react to it).", s.speedKmh, 0f..130f,
            { "${it.roundToInt()} km/h" }) { v -> set { it.copy(speedKmh = v.roundToInt().toFloat()) } }
        DSlider("Steering wheel", "Left negative, right positive. The front wheels turn in Astra Drive.", s.steeringDeg, -540f..540f,
            { "${it.roundToInt()}°" }) { v -> set { it.copy(steeringDeg = v.roundToInt().toFloat()) } }
    }

    DSection("Lights")
    DCard {
        SimChips("Headlights", CarSim.Lamps.entries, s.lamps, { it.label }) { v -> set { it.copy(lamps = v) } }
        SimChips("Indicators", CarSim.Turn.entries, s.turn, { it.label }) { v -> set { it.copy(turn = v) } }
        SettingsToggle(Icons.Filled.FlashlightOn, "Front fog lights", "", s.frontFog) { v -> set { it.copy(frontFog = v) } }
        SettingsToggle(Icons.Filled.FlashlightOn, "Rear fog light", "", s.rearFog) { v -> set { it.copy(rearFog = v) } }
    }

    DSection("Brakes")
    DCard {
        SettingsToggle(Icons.Filled.StopCircle, "Foot brake", "The brake lights in Astra Drive.", s.brake) { v -> set { it.copy(brake = v) } }
        SettingsToggle(Icons.Filled.LocalParking, "Handbrake", "", s.handbrake) { v -> set { it.copy(handbrake = v) } }
    }

    DSection("Doors & belts")
    DCard {
        val d = s.doors
        SimToggles(
            listOf(
                "Front left" to d.frontLeft, "Front right" to d.frontRight, "Rear left" to d.rearLeft,
                "Rear right" to d.rearRight, "Bonnet" to d.bonnet, "Tailgate" to d.tailgate,
            )
        ) { i, v ->
            set {
                it.copy(doors = when (i) {
                    0 -> d.copy(frontLeft = v); 1 -> d.copy(frontRight = v); 2 -> d.copy(rearLeft = v)
                    3 -> d.copy(rearRight = v); 4 -> d.copy(bonnet = v); else -> d.copy(tailgate = v)
                })
            }
        }
        SettingsToggle(Icons.Filled.AirlineSeatReclineNormal, "Driver's belt open", "", s.beltOpen) { v -> set { it.copy(beltOpen = v) } }
    }

    DSection("Parking sensors")
    DCard {
        DSlider("Rear obstacle", "0 = nothing, 1 = very close, 10 = far away.", s.pdcRear.toFloat(), 0f..10f,
            { if (it.roundToInt() == 0) "None" else "${it.roundToInt()}" }) { v -> set { it.copy(pdcRear = v.roundToInt()) } }
    }

    DSection("Climate")
    DCard {
        SettingsToggle(Icons.Filled.AcUnit, "Air conditioning", "", s.acOn) { v -> set { it.copy(acOn = v) } }
        DSlider("Temperature", "", s.tempC, 16f..28f, { "${(it * 2).roundToInt() / 2f} °C" }) { v -> set { it.copy(tempC = (v * 2).roundToInt() / 2f) } }
        DSlider("Fan", "", s.fan.toFloat(), 0f..7f, { "${it.roundToInt()}" }) { v -> set { it.copy(fan = v.roundToInt()) } }
    }
    Spacer(Modifier.height(10.dp))
}

/** One choice out of a few, as chips (the same chips as elsewhere in the settings). */
@Composable
private fun <T> SimChips(title: String, options: List<T>, selected: T, label: (T) -> String, onPick: (T) -> Unit) {
    Column(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 10.dp)) {
        Text(title, color = DTextHi, fontSize = 15.sp)
        Spacer(Modifier.height(8.dp))
        Row(Modifier.horizontalScroll(rememberScrollState())) {
            options.forEach { o -> SimChip(label(o), o == selected) { onPick(o) } }
        }
    }
}

/** A row of on/off chips (the doors). */
@Composable
private fun SimToggles(items: List<Pair<String, Boolean>>, onSet: (Int, Boolean) -> Unit) {
    Column(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 10.dp)) {
        Text("Open doors", color = DTextHi, fontSize = 15.sp)
        Spacer(Modifier.height(8.dp))
        Row(Modifier.horizontalScroll(rememberScrollState())) {
            items.forEachIndexed { i, (name, open) -> SimChip(name, open) { onSet(i, !open) } }
        }
    }
}

@Composable
private fun SimChip(text: String, selected: Boolean, onClick: () -> Unit) {
    Box(
        Modifier.padding(end = 8.dp).clip(RoundedCornerShape(50)).background(if (selected) DRed else DPanelHi)
            .border(1.dp, if (selected) DRed else DLine, RoundedCornerShape(50))
            .clickable(onClick = onClick).padding(horizontal = 16.dp, vertical = 9.dp)
    ) { Text(text, color = Color.White, fontSize = 14.sp, fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Normal) }
}
