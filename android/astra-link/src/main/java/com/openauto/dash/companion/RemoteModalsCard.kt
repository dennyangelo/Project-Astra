package com.openauto.dash.companion

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Slider
import androidx.compose.material3.SliderDefaults
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.openauto.dash.link.RemoteCarSim
import com.openauto.dash.link.TriggerModal
import kotlin.math.roundToInt

private val AstraAccent = Color(0xFFFF1A12)

/**
 * Remote modal, 3D scene, GPS test-drive, and bidirectional CANbus/Astra Drive simulator
 * inside Astra Link: stays 1:1 synchronized with the head unit's Settings & CarSim.
 */
@OptIn(ExperimentalLayoutApi::class)
@Composable
internal fun RemoteModalsCard(modifier: Modifier = Modifier) {
    var doorMask by remember { mutableIntStateOf(TriggerModal.DOOR_LF or TriggerModal.DOOR_RF) }
    var beltMask by remember { mutableIntStateOf(TriggerModal.BELT_DRIVER) }
    val sim by LinkServer.remoteCarSim.collectAsState()
    var simExpanded by remember { mutableStateOf(false) }
    var driveExpanded by remember { mutableStateOf(false) }

    val sendSim = { transform: (RemoteCarSim) -> RemoteCarSim ->
        LinkServer.sendRemoteCarSim(transform(sim))
    }

    val doorOptions = listOf(
        TriggerModal.DOOR_LF to "LV",
        TriggerModal.DOOR_RF to "RV",
        TriggerModal.DOOR_LR to "LA",
        TriggerModal.DOOR_RR to "RA",
        TriggerModal.DOOR_TAIL to "Klep",
        TriggerModal.DOOR_BONNET to "Kap"
    )
    val beltOptions = listOf(
        TriggerModal.BELT_DRIVER to "1 Best.",
        TriggerModal.BELT_PASSENGER to "2 Bijr.",
        TriggerModal.BELT_REAR_LEFT to "3 AL",
        TriggerModal.BELT_REAR_MID to "4 AM",
        TriggerModal.BELT_REAR_RIGHT to "5 AR"
    )
    val sceneOptions = listOf(
        0 to "Deuren",
        1 to "Gordel",
        2 to "Uit",
        3 to "Interieur",
        4 to "Idle",
        5 to "Stoplicht",
        6 to "Hulpdienst",
        8 to "Kaart"
    )

    Panel(
        modifier = modifier.border(1.dp, AstraAccent.copy(alpha = 0.28f), MaterialTheme.shapes.large)
    ) {
        Column(modifier = Modifier.padding(18.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = "Astra modals & 3D scenes",
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.SemiBold,
                        color = CompanionColors.Text
                    )
                    Text(
                        text = "1:1 synchroon met de headunit (CAN, scenes & testrit)",
                        style = MaterialTheme.typography.bodySmall,
                        color = CompanionColors.Muted
                    )
                }
                TextButton(onClick = { LinkServer.triggerModal(TriggerModal.Kind.DISMISS_ALL) }) {
                    Text("Sluit alles", color = AstraAccent)
                }
            }

            Spacer(Modifier.height(10.dp))
            Text("GPS Testrit (bochten + rem + Waze/Flitsmeister)", style = MaterialTheme.typography.labelMedium, color = CompanionColors.Muted)
            Spacer(Modifier.height(6.dp))
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(6.dp),
                verticalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                if (sim.testDrive) {
                    ActionPill("Stop Testrit (actief)") {
                        sendSim { it.copy(testDrive = false) }
                        LinkServer.triggerModal(TriggerModal.Kind.TEST_DRIVE, option = 0)
                    }
                } else {
                    ActionPill("Start GPS Testrit") {
                        sendSim { it.copy(testDrive = true) }
                        LinkServer.triggerModal(TriggerModal.Kind.TEST_DRIVE, option = 1)
                    }
                }
            }
            Spacer(Modifier.height(8.dp))
            SimSliderRow(
                title = "Testrit snelheid",
                valueText = if (sim.testDrive) {
                    "${sim.testDriveActualKmh.roundToInt()} -> ${sim.testDriveSpeedKmh.roundToInt()} km/h"
                } else {
                    "Doel ${sim.testDriveSpeedKmh.roundToInt()} km/h"
                },
                value = sim.testDriveSpeedKmh,
                range = 0f..160f
            ) { v ->
                sendSim { it.copy(testDriveSpeedKmh = v.roundToInt().toFloat()) }
            }
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(6.dp),
                verticalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                listOf(0, 50, 80, 100, 130, 160).forEach { kmh ->
                    SelectPill(
                        label = "$kmh km/h",
                        selected = sim.testDriveSpeedKmh.roundToInt() == kmh
                    ) {
                        sendSim { it.copy(testDriveSpeedKmh = kmh.toFloat()) }
                    }
                }
            }

            Spacer(Modifier.height(12.dp))
            Text("Astra Drive 3D Scenes", style = MaterialTheme.typography.labelMedium, color = CompanionColors.Muted)
            Spacer(Modifier.height(6.dp))
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(6.dp),
                verticalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                sceneOptions.forEach { (idx, label) ->
                    ActionPill(label) { LinkServer.triggerModal(TriggerModal.Kind.SCENE, option = idx) }
                }
            }

            Spacer(Modifier.height(12.dp))
            Text("Deuren (kies 1 of meer)", style = MaterialTheme.typography.labelMedium, color = CompanionColors.Muted)
            Spacer(Modifier.height(6.dp))
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(6.dp),
                verticalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                doorOptions.forEach { (bit, label) ->
                    val on = (doorMask and bit) != 0
                    SelectPill(label = label, selected = on) {
                        val next = doorMask xor bit
                        if (next != 0) doorMask = next
                    }
                }
                ActionPill("Toon Deur-modal") {
                    LinkServer.triggerModal(TriggerModal.Kind.DOORS, mask = doorMask)
                }
            }

            Spacer(Modifier.height(12.dp))
            Text("Gordels (los)", style = MaterialTheme.typography.labelMedium, color = CompanionColors.Muted)
            Spacer(Modifier.height(6.dp))
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(6.dp),
                verticalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                beltOptions.forEach { (bit, label) ->
                    val on = (beltMask and bit) != 0
                    SelectPill(label = label, selected = on) { beltMask = beltMask xor bit }
                }
                ActionPill("Toon Gordel-modal") {
                    LinkServer.triggerModal(TriggerModal.Kind.BELT, mask = beltMask)
                }
            }

            Spacer(Modifier.height(12.dp))
            Text("Proximity Radar & Rearcam", style = MaterialTheme.typography.labelMedium, color = CompanionColors.Muted)
            Spacer(Modifier.height(6.dp))
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(6.dp),
                verticalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                ActionPill("Radar Achter") { LinkServer.triggerModal(TriggerModal.Kind.RADAR, option = 0) }
                ActionPill("Radar Voor") { LinkServer.triggerModal(TriggerModal.Kind.RADAR, option = 1) }
                ActionPill("Rondom (V+A)") { LinkServer.triggerModal(TriggerModal.Kind.RADAR, option = 2) }
                ActionPill("Cam + Radar") { LinkServer.triggerModal(TriggerModal.Kind.REVERSE, option = 0) }
                ActionPill("Alleen Camera") { LinkServer.triggerModal(TriggerModal.Kind.REVERSE, option = 1) }
                ActionPill("Halve Radar") { LinkServer.triggerModal(TriggerModal.Kind.REVERSE, option = 2) }
            }

            Spacer(Modifier.height(14.dp))
            Row(
                modifier = Modifier.fillMaxWidth().clickable { simExpanded = !simExpanded },
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column {
                    Text(
                        "Remote CANbus Simulator (1:1)",
                        style = MaterialTheme.typography.titleSmall,
                        fontWeight = FontWeight.SemiBold,
                        color = CompanionColors.Text
                    )
                    Text(
                        if (sim.on) "AAN · synchroniseert live met auto" else "Uit · tik om te openen",
                        style = MaterialTheme.typography.bodySmall,
                        color = if (sim.on) AstraAccent else CompanionColors.Muted
                    )
                }
                Switch(
                    checked = sim.on,
                    onCheckedChange = { on -> sendSim { it.copy(on = on) }; if (on) simExpanded = true },
                    colors = SwitchDefaults.colors(checkedThumbColor = Color.White, checkedTrackColor = AstraAccent)
                )
            }

            if (simExpanded || sim.on) {
                Spacer(Modifier.height(8.dp))
                FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    SelectPill("Contact ${if (sim.ignition) "AAN" else "UIT"}", sim.ignition) { sendSim { it.copy(ignition = !it.ignition) } }
                    listOf("P", "R", "N", "D").forEach { g ->
                        SelectPill("Gear $g", sim.gear == g) { sendSim { it.copy(gear = g) } }
                    }
                    SelectPill("Voetrem", sim.brake) { sendSim { it.copy(brake = !it.brake) } }
                    SelectPill("Handrem", sim.handbrake) { sendSim { it.copy(handbrake = !it.handbrake) } }
                    SelectPill("Gordel los", sim.beltOpen) { sendSim { it.copy(beltOpen = !it.beltOpen) } }
                }
                Spacer(Modifier.height(8.dp))
                Text("Verlichting & Knippers", style = MaterialTheme.typography.labelMedium, color = CompanionColors.Muted)
                Spacer(Modifier.height(4.dp))
                FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    listOf("OFF" to "Uit", "DRL" to "DRL", "LOW" to "Dim", "HIGH" to "Groot").forEach { (k, lbl) ->
                        SelectPill(lbl, sim.lamps == k) { sendSim { it.copy(lamps = k) } }
                    }
                    SelectPill("Mist V", sim.frontFog) { sendSim { it.copy(frontFog = !it.frontFog) } }
                    SelectPill("Mist A", sim.rearFog) { sendSim { it.copy(rearFog = !it.rearFog) } }
                    listOf("OFF" to "Knippers Uit", "LEFT" to "Links", "RIGHT" to "Rechts", "HAZARD" to "Alarm").forEach { (k, lbl) ->
                        SelectPill(lbl, sim.turn == k) { sendSim { it.copy(turn = k) } }
                    }
                }
                Spacer(Modifier.height(8.dp))
                Text("Deuren Simulator", style = MaterialTheme.typography.labelMedium, color = CompanionColors.Muted)
                Spacer(Modifier.height(4.dp))
                FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    doorOptions.forEach { (bit, lbl) ->
                        val open = (sim.doorMask and bit) != 0
                        SelectPill(lbl, open) { sendSim { it.copy(doorMask = it.doorMask xor bit) } }
                    }
                }
                Spacer(Modifier.height(8.dp))
                SimSliderRow("Snelheid", "${sim.speedKmh.roundToInt()} km/h", sim.speedKmh, 0f..130f) { v ->
                    sendSim { it.copy(speedKmh = v.roundToInt().toFloat()) }
                }
                SimSliderRow("Stuurhoek", "${sim.steeringDeg.roundToInt()}°", sim.steeringDeg, -540f..540f) { v ->
                    sendSim { it.copy(steeringDeg = v.roundToInt().toFloat()) }
                }
                SimSliderRow("PDC Achter", if (sim.pdcRear == 0) "Uit" else "${sim.pdcRear}", sim.pdcRear.toFloat(), 0f..10f) { v ->
                    sendSim { it.copy(pdcRear = v.roundToInt()) }
                }
                FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    SelectPill("Airco ${if (sim.acOn) "AAN" else "UIT"}", sim.acOn) { sendSim { it.copy(acOn = !it.acOn) } }
                    ActionPill("Temp -") { sendSim { it.copy(tempC = (it.tempC - 0.5f).coerceAtLeast(16f)) } }
                    SelectPill("${sim.tempC}°C · Fan ${sim.fan}", true) { sendSim { it.copy(fan = (it.fan % 7) + 1) } }
                    ActionPill("Temp +") { sendSim { it.copy(tempC = (it.tempC + 0.5f).coerceAtMost(28f)) } }
                }
            }

            Spacer(Modifier.height(12.dp))
            Row(
                modifier = Modifier.fillMaxWidth().clickable { driveExpanded = !driveExpanded },
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column {
                    Text(
                        "Astra Drive Settings (1:1 sync)",
                        style = MaterialTheme.typography.titleSmall,
                        fontWeight = FontWeight.SemiBold,
                        color = CompanionColors.Text
                    )
                    Text(
                        "Neon, Ad Astra, dag/nacht & auto-grootte",
                        style = MaterialTheme.typography.bodySmall,
                        color = CompanionColors.Muted
                    )
                }
                Text(if (driveExpanded) "▲" else "▼", color = CompanionColors.Muted)
            }

            if (driveExpanded) {
                Spacer(Modifier.height(8.dp))
                FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    SelectPill("Neon Straten", sim.mapTheme == "neon") {
                        sendSim { it.copy(mapTheme = if (it.mapTheme == "neon") "astra" else "neon") }
                    }
                    listOf("auto" to "Auto", "day" to "Dag", "dusk" to "Schemer", "night" to "Nacht").forEach { (k, lbl) ->
                        SelectPill(lbl, sim.ambientMode == k) { sendSim { it.copy(ambientMode = k) } }
                    }
                }
                Spacer(Modifier.height(6.dp))
                // Ad Astra: the sky over the map opens into space while music plays loud enough
                FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    SelectPill("Ad Astra", sim.adAstra == true) {
                        sendSim { it.copy(adAstra = it.adAstra != true) }
                    }
                }
                if (sim.adAstra == true) {
                    val sens = sim.adAstraSens ?: 0.5f
                    SimSliderRow(
                        "Muziekdetectie",
                        when { sens < 0.25f -> "Alleen hard"; sens > 0.75f -> "Ook zacht"; else -> "${(sens * 100).roundToInt()}%" },
                        sens, 0f..1f
                    ) { v -> sendSim { it.copy(adAstraSens = v) } }
                }
                SimSliderRow("Muziek autolicht", "${(sim.musicLights * 100).roundToInt()}%", sim.musicLights, 0f..1f) { v ->
                    sendSim { it.copy(musicLights = v) }
                }
                SimSliderRow("Auto grootte", "${"%.1f".format(sim.carScale)}×", sim.carScale, 1f..3.5f) { v ->
                    sendSim { it.copy(carScale = (v * 10f).roundToInt() / 10f) }
                }
            }
        }
    }
}

@Composable
private fun SimSliderRow(
    title: String,
    valueText: String,
    value: Float,
    range: ClosedFloatingPointRange<Float>,
    onChange: (Float) -> Unit
) {
    Column(modifier = Modifier.fillMaxWidth()) {
        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
            Text(title, style = MaterialTheme.typography.labelMedium, color = CompanionColors.Muted)
            Text(valueText, style = MaterialTheme.typography.labelMedium, fontWeight = FontWeight.SemiBold, color = Color.White)
        }
        Slider(
            value = value.coerceIn(range),
            onValueChange = onChange,
            valueRange = range,
            colors = SliderDefaults.colors(thumbColor = AstraAccent, activeTrackColor = AstraAccent, inactiveTrackColor = CompanionColors.SurfaceHigh)
        )
    }
}

@Composable
private fun SelectPill(label: String, selected: Boolean, onClick: () -> Unit) {
    Box(
        modifier = Modifier
            .clip(RoundedCornerShape(999.dp))
            .background(if (selected) AstraAccent.copy(alpha = 0.22f) else CompanionColors.SurfaceHigh)
            .border(1.dp, if (selected) AstraAccent else Color.Transparent, RoundedCornerShape(999.dp))
            .clickable(onClick = onClick)
            .padding(horizontal = 11.dp, vertical = 6.dp)
    ) {
        Text(
            text = label,
            style = MaterialTheme.typography.labelMedium,
            fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Normal,
            color = if (selected) CompanionColors.Text else CompanionColors.Muted
        )
    }
}

@Composable
private fun ActionPill(label: String, onClick: () -> Unit) {
    Box(
        modifier = Modifier
            .clip(RoundedCornerShape(999.dp))
            .background(AstraAccent.copy(alpha = 0.16f))
            .border(1.dp, AstraAccent.copy(alpha = 0.65f), RoundedCornerShape(999.dp))
            .clickable(onClick = onClick)
            .padding(horizontal = 12.dp, vertical = 6.dp)
    ) {
        Text(
            text = label,
            style = MaterialTheme.typography.labelMedium,
            fontWeight = FontWeight.SemiBold,
            color = Color.White
        )
    }
}
