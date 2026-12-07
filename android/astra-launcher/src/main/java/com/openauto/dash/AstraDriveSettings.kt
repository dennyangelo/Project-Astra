package com.openauto.dash

import android.app.Activity
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material.icons.filled.Campaign
import androidx.compose.material.icons.filled.LocalPolice
import androidx.compose.material.icons.filled.Movie
import androidx.compose.material.icons.filled.Navigation
import androidx.compose.material.icons.filled.Place
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.Sensors
import androidx.compose.material.icons.filled.SwapHoriz
import androidx.compose.material.icons.filled.Traffic
import androidx.compose.material.icons.filled.Videocam
import androidx.compose.material3.Icon
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Slider
import androidx.compose.material3.SliderDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlin.math.roundToInt

internal val DRed = Color(0xFFFF1A12)
private val DRedDeep = Color(0xFF8A0E08)
internal val DPanelHi = Color(0xFF17171A)
internal val DLine = Color(0xFF232327)
internal val DTextHi = Color(0xFFF4F4F5)
internal val DTextLo = Color(0xFF9A9AA2)

/** Opel's Astra J paints, then a few of our own. */
private val PAINTS = listOf(
    "Carbon Flash" to "#0d1016",
    "Summit White" to "#e9ebee",
    "Sovereign Silver" to "#a9adb3",
    "Cosmic Grey" to "#4a4d52",
    "Power Red" to "#b3120e",
    "Royal Blue" to "#1b2f6b",
    "Astra Red" to "#ff1a12",
)
private val BUILDINGS = listOf("Astra red" to "astra", "Graphite" to "#17181d", "Slate" to "#25272d", "Night" to "#0c0d10", "Ash" to "#33353b")
private val ROUTES = listOf("White" to "#f4f4f5", "Astra red" to "#ff1a12", "Ember" to "#ff5a1f", "Ice" to "#3d9bff")

/** Every Astra Drive option: the 3D navigation in the map tile ([AstraDrive]). */
@Composable
internal fun AstraDriveSettingsPane() {
    val context = LocalContext.current
    AstraDrive.load(context)
    // re-read on every change so the controls show what is stored
    val tick by AstraDrive.changes.collectAsState()
    val p = remember(tick) { AstraDrive.prefs(context) }

    DSection("Navigation map")
    // Astra Drive is the only map (the flat MapLibre map is gone from the tile, the media stage and
    // the GTA circle), so there is no switch for it any more.
    DCard {
        SettingsToggle(
            Icons.Filled.Movie, "Doors, belt & engine off as scenes",
            "With Astra Drive on screen, an open door, an open belt while driving and switching the engine off play as full-screen " +
                "3D scenes in the map (one smooth camera move in and out) instead of pop-ups. With another app in front the pop-ups come as before.",
            p[AstraDrive.SCENES]
        ) { AstraDrive.set(context, AstraDrive.SCENES, it) }
    }

    DSection("Camera & picture")
    DCard {
        DSlider("Sharpness", "Renders more pixels than the screen has and scales down, so roads, text and the car have clean edges. " +
            "It steps down by itself when the frame rate drops below 60.",
            p[AstraDrive.QUALITY], 1f..2f, { "%.2f×".format(it) }) { AstraDrive.set(context, AstraDrive.QUALITY, it) }
        DSlider("Motion blur", "Blur at the edges of the map while driving, stronger with speed. 0 = off.",
            p[AstraDrive.MOTION_BLUR], 0f..1f, { if (it < 0.01f) "Off" else "${(it * 100).roundToInt()}%" }) { AstraDrive.set(context, AstraDrive.MOTION_BLUR, it) }
        DSlider("Camera moves", "How long the film-like moves take: to the destination, the overview, back behind the car.",
            p[AstraDrive.TRANSITION_MS].toFloat(), 600f..3200f, { "%.1f s".format(it / 1000f) }) { AstraDrive.set(context, AstraDrive.TRANSITION_MS, it.roundToInt()) }
        DSlider("Camera tilt", "How far the camera looks forward over the car.",
            p[AstraDrive.PITCH].toFloat(), 40f..78f, { "${it.roundToInt()}°" }) { AstraDrive.set(context, AstraDrive.PITCH, it.roundToInt()) }
        DSlider("Closeness", "How close the camera follows in town; on the motorway it eases one step out.",
            p[AstraDrive.ZOOM], 18.5f..21.5f, { "%.1f".format(it) }) { AstraDrive.set(context, AstraDrive.ZOOM, it) }
    }

    DSection("Your car")
    DCard {
        DSlider("Car size", "The Astra's size on the map (1 = true to scale).",
            p[AstraDrive.CAR_SCALE], 1f..3.5f, { "%.1f×".format(it) }) { AstraDrive.set(context, AstraDrive.CAR_SCALE, it) }
        DSwatches("Paint", PAINTS, AstraDrive.paint(context)) { AstraDrive.set(context, AstraDrive.PAINT, it) }
        var plate by remember { mutableStateOf(AstraDrive.plate(context)) }
        Column(Modifier.padding(horizontal = 16.dp, vertical = 10.dp)) {
            Text("Number plate", color = DTextHi, fontSize = 15.sp)
            Spacer(Modifier.height(6.dp))
            OutlinedTextField(
                value = plate,
                onValueChange = { v ->
                    plate = v.uppercase().filter { it.isLetterOrDigit() || it == '-' || it == ' ' }.take(10)
                    AstraDrive.set(context, AstraDrive.PLATE, plate)
                },
                singleLine = true,
                keyboardOptions = KeyboardOptions(capitalization = KeyboardCapitalization.Characters),
                colors = OutlinedTextFieldDefaults.colors(
                    focusedBorderColor = DRed, unfocusedBorderColor = DLine, cursorColor = DRed,
                    focusedTextColor = DTextHi, unfocusedTextColor = DTextHi
                )
            )
        }
        DSlider("Lights on the music", "The tail lights pulse on the bass of what is playing. 0 = off.",
            p[AstraDrive.MUSIC_LIGHTS], 0f..1f, { if (it < 0.01f) "Off" else "${(it * 100).roundToInt()}%" }) { AstraDrive.set(context, AstraDrive.MUSIC_LIGHTS, it) }
        SettingsToggle(
            Icons.Filled.SwapHoriz, "Steering the other way",
            "The front wheels follow the steering wheel from the CAN bus. Turn this on if they turn the wrong way.",
            p[AstraDrive.STEER_INVERT]
        ) { AstraDrive.set(context, AstraDrive.STEER_INVERT, it) }
    }

    DSection("Parking hardware")
    DCard {
        SettingsToggle(
            Icons.Filled.Sensors, "Front parking sensors",
            "The car has sensors in the front bumper. Off: the parking scene shows only the rear, without turning the car round.",
            p[AstraDrive.PDC_FRONT]
        ) { AstraDrive.set(context, AstraDrive.PDC_FRONT, it) }
        SettingsToggle(
            Icons.Filled.Sensors, "Rear parking sensors",
            "The car has sensors in the rear bumper. Off: the parking scene shows only the front.",
            p[AstraDrive.PDC_REAR]
        ) { AstraDrive.set(context, AstraDrive.PDC_REAR, it) }
        SettingsToggle(
            Icons.Filled.Videocam, "Rear camera",
            "A reversing camera is fitted: reverse gear shows Astra's own camera view with the guide lines. Off: reverse shows the rear sensors instead.",
            p[AstraDrive.REAR_CAMERA]
        ) { AstraDrive.set(context, AstraDrive.REAR_CAMERA, it) }
    }

    DSection("Try a scene")
    DCard {
        val testActive by TrafficTestDrive.active.collectAsState()
        DTestRow(
            if (testActive) "Stop GPS Testrit" else "Start GPS Testrit (bochten + Waze/FM)",
            if (testActive) "Testrit draait op de kaart: auto stuurt in bochten, remt en toont Waze/Flitsmeister meldingen."
            else "Rijdt een route over de kaart met GPS-bochten, remlichten, knipperlichten, Waze/Flitsmeister & hulpdienst."
        ) {
            TrafficTestDrive.toggle(context)
            if (!testActive) {
                var c: android.content.Context? = context
                while (c is android.content.ContextWrapper && c !is Activity) c = c.baseContext
                (c as? Activity)?.finish()
            }
        }
        // where the test drive starts and goes (blank: from the car, to a random road)
        var tdFrom by remember { mutableStateOf(TrafficTestDrive.startText(context)) }
        var tdTo by remember { mutableStateOf(TrafficTestDrive.goalText(context)) }
        val tdNote by TrafficTestDrive.note.collectAsState()
        Column(Modifier.padding(horizontal = 16.dp, vertical = 10.dp)) {
            Text("Testrit plek", color = DTextHi, fontSize = 15.sp)
            Text("Adres, plaats of naam. Leeg: vanaf de auto, naar een willekeurige weg.", color = DTextLo, fontSize = 12.sp)
            Spacer(Modifier.height(6.dp))
            val tdColors = OutlinedTextFieldDefaults.colors(
                focusedBorderColor = DRed, unfocusedBorderColor = DLine, cursorColor = DRed,
                focusedTextColor = DTextHi, unfocusedTextColor = DTextHi, focusedLabelColor = DRed, unfocusedLabelColor = DTextLo
            )
            OutlinedTextField(
                value = tdFrom, onValueChange = { tdFrom = it.take(120); TrafficTestDrive.setFrom(context, tdFrom) },
                label = { Text("Vanaf") }, singleLine = true, colors = tdColors, modifier = Modifier.fillMaxWidth()
            )
            Spacer(Modifier.height(6.dp))
            OutlinedTextField(
                value = tdTo, onValueChange = { tdTo = it.take(120); TrafficTestDrive.setTo(context, tdTo) },
                label = { Text("Naar") }, singleLine = true, colors = tdColors, modifier = Modifier.fillMaxWidth()
            )
            if (tdNote.isNotBlank()) Text(tdNote, color = DTextLo, fontSize = 12.sp, modifier = Modifier.padding(top = 4.dp))
        }
        val testKmh by TrafficTestDrive.targetSpeedKmh.collectAsState()
        DSlider("Testrit snelheid", "Hoe hard de testrit rijdt. Ook tijdens de rit aan te passen (op de kaart of in Astra Link): de auto trekt er rustig naartoe op of remt af.",
            testKmh, 0f..TrafficTestDrive.MAX_TARGET_KMH, { "${it.roundToInt()} km/h" }) { TrafficTestDrive.setTargetSpeed(it.roundToInt().toFloat()) }
        SCENE_TESTS.forEachIndexed { i, t ->
            Box(Modifier.fillMaxWidth().padding(start = 64.dp).height(1.dp).background(DLine))
            DTestRow(t.title, t.detail) {
                AstraDrive.testScene(t.mode, t.args)
                // the scene plays in the map tile: back to it
                var c: android.content.Context? = context
                while (c is android.content.ContextWrapper && c !is Activity) c = c.baseContext
                (c as? Activity)?.finish()
            }
        }
    }

    DSection("Map")
    DCard {
        DSwatches("Buildings", BUILDINGS, p[AstraDrive.BUILDING_COLOR] ?: "#17181d") { AstraDrive.set(context, AstraDrive.BUILDING_COLOR, it) }
        DSwatches("Route", ROUTES, p[AstraDrive.ROUTE_COLOR] ?: "#f4f4f5") { AstraDrive.set(context, AstraDrive.ROUTE_COLOR, it) }
        SettingsToggle(
            Icons.Filled.Navigation, "Neon streets",
            "Every major road glows red in 3D, like in the original Astra 3D Nav.",
            (p[AstraDrive.MAP_THEME] ?: "astra") == "neon"
        ) { AstraDrive.set(context, AstraDrive.MAP_THEME, if (it) "neon" else "astra") }
        SettingsToggle(
            Icons.Filled.Place, "Plaatsen op gebouwen",
            "Supermarkten, tankstations, eten en meer als icoontjes op de kant van hun gebouw die de auto ziet. " +
                "Uit: alleen als je rondkijkt (dubbel tikken op de kaart).",
            p[AstraDrive.POI_ON_BUILDINGS]
        ) { AstraDrive.set(context, AstraDrive.POI_ON_BUILDINGS, it) }
        SettingsToggle(
            Icons.Filled.AutoAwesome, "Ad Astra",
            "While music plays, the sky over the map opens into space: stars, the Milky Way, planets passing by " +
                "and now and then a comet, moving a little with the bass. The streets and the route stay.",
            p[AstraDrive.AD_ASTRA]
        ) { AstraDrive.set(context, AstraDrive.AD_ASTRA, it) }
        if (p[AstraDrive.AD_ASTRA]) {
            DSlider("Music detection", "How loud the music has to play before space opens. Higher = soft music too.",
                p[AstraDrive.AD_ASTRA_SENS], 0f..1f, {
                    when {
                        it < 0.25f -> "Loud only"
                        it > 0.75f -> "Soft too"
                        else -> "${(it * 100).roundToInt()}%"
                    }
                }) { AstraDrive.set(context, AstraDrive.AD_ASTRA_SENS, it) }
        }
        DAmbientChips(p[AstraDrive.AMBIENT_MODE] ?: "auto") { AstraDrive.set(context, AstraDrive.AMBIENT_MODE, it) }
        SettingsToggle(
            Icons.Filled.Traffic, "Traffic lights on the route",
            "The traffic lights from OpenStreetMap along the route, in 3D; the car waits at them with its brake lights on.",
            p[AstraDrive.TRAFFIC_LIGHTS]
        ) { AstraDrive.set(context, AstraDrive.TRAFFIC_LIGHTS, it) }
        SettingsToggle(
            Icons.Filled.LocalPolice, "Flitsmeister & Waze reports",
            "Cameras, police, accidents and hazards as glowing columns on the road.",
            p[AstraDrive.REPORTS]
        ) { AstraDrive.set(context, AstraDrive.REPORTS, it) }
        SettingsToggle(
            Icons.Filled.Campaign, "Emergency vehicle guide",
            "When an ambulance, the fire brigade or the police is reported close by: arrows on the road to the side to move to, " +
                "and the lane the emergency vehicle uses pulsing red and blue.",
            p[AstraDrive.EMERGENCY_GUIDE]
        ) { AstraDrive.set(context, AstraDrive.EMERGENCY_GUIDE, it) }
    }
    Spacer(Modifier.height(10.dp))
    Text(
        "Changes show at once in the map tile. Routes come from Valhalla, places from Photon and traffic lights from OpenStreetMap; " +
            "the voice and the cluster follow the same route as Astra's own navigation.",
        color = DTextLo, fontSize = 12.sp, modifier = Modifier.padding(horizontal = 6.dp)
    )
}

private class SceneTest(val title: String, val detail: String, val mode: String, val args: String? = null)

private val SCENE_TESTS = listOf(
    SceneTest("Doors open", "Driver's door and tailgate open, the way an open door shows while Astra Drive is on screen.", "deuren", "{\"doors\":[1,0,0,0,0,1]}"),
    SceneTest("Belt open", "The driver's belt unbuckled: the seat glows red.", "gordels", "{\"seats\":[1,0,0,0,0]}"),
    SceneTest("Engine off", "The shutdown scene that plays when you switch the ignition off.", "shutdown"),
    SceneTest("Interior", "The cabin, as shown while parked.", "interieur"),
    SceneTest("Idle", "The car at rest, slowly turning.", "idle"),
    SceneTest("Traffic light", "Waiting at a red light.", "stoplight"),
    SceneTest("Emergency vehicle", "An ambulance or police car close by.", "emergency"),
)

/** A row that does something (the same look as the rows elsewhere in the settings). */
@Composable
private fun DTestRow(title: String, detail: String, onClick: () -> Unit) {
    Row(
        Modifier.fillMaxWidth().clickable(onClick = onClick).padding(horizontal = 16.dp, vertical = 14.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Box(
            Modifier.size(36.dp).clip(RoundedCornerShape(11.dp)).background(Brush.linearGradient(listOf(DRed, DRedDeep))),
            contentAlignment = Alignment.Center
        ) { Icon(Icons.Filled.PlayArrow, null, tint = Color.White, modifier = Modifier.size(20.dp)) }
        Spacer(Modifier.width(14.dp))
        Column(Modifier.weight(1f)) {
            Text(title, color = DTextHi, fontSize = 16.sp, fontWeight = FontWeight.Medium)
            Text(detail, color = DTextLo, fontSize = 12.sp, maxLines = 2)
        }
        Text("›", color = DTextLo, fontSize = 22.sp)
    }
}

@Composable
internal fun DSection(title: String) {
    Text(
        title.uppercase(), color = DRed, fontSize = 12.sp, fontWeight = FontWeight.SemiBold, letterSpacing = 1.2.sp,
        modifier = Modifier.padding(start = 6.dp, top = 8.dp, bottom = 8.dp)
    )
}

@Composable
internal fun DCard(content: @Composable () -> Unit) {
    Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(20.dp)).background(DPanelHi).padding(vertical = 4.dp)) { content() }
    Spacer(Modifier.height(8.dp))
}

/** A slider that stores when the finger lifts (not on every step), with its value on the right. */
@Composable
internal fun DSlider(
    title: String,
    detail: String,
    stored: Float,
    range: ClosedFloatingPointRange<Float>,
    format: (Float) -> String,
    onSet: (Float) -> Unit,
) {
    var v by remember(stored) { mutableFloatStateOf(stored.coerceIn(range)) }
    Column(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 8.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Text(title, color = DTextHi, fontSize = 15.sp, modifier = Modifier.weight(1f))
            Text(format(v), color = DRed, fontSize = 14.sp, fontWeight = FontWeight.SemiBold)
        }
        Text(detail, color = DTextLo, fontSize = 12.sp)
        Slider(
            value = v,
            onValueChange = { v = it },
            onValueChangeFinished = { onSet(v) },
            valueRange = range,
            colors = SliderDefaults.colors(thumbColor = DRed, activeTrackColor = DRed, inactiveTrackColor = DLine)
        )
    }
}

@Composable
private fun DAmbientChips(selected: String, onPick: (String) -> Unit) {
    val options = listOf("auto" to "Auto (Sun)", "day" to "Day", "dusk" to "Dusk", "night" to "Night")
    Column(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 10.dp)) {
        Text("Time-of-day shading", color = DTextHi, fontSize = 15.sp)
        Text("Matches the car's reflections & map sky to daylight, dusk or night.", color = DTextLo, fontSize = 12.sp)
        Spacer(Modifier.height(8.dp))
        Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            for ((key, label) in options) {
                val chosen = key == selected
                Box(
                    Modifier.clip(RoundedCornerShape(50))
                        .background(if (chosen) DRed else DPanelHi)
                        .border(1.dp, if (chosen) DRed else DLine, RoundedCornerShape(50))
                        .clickable { onPick(key) }
                        .padding(horizontal = 14.dp, vertical = 8.dp)
                ) { Text(label, color = Color.White, fontSize = 13.sp, fontWeight = if (chosen) FontWeight.SemiBold else FontWeight.Normal) }
            }
        }
    }
}

@Composable
private fun DSwatches(title: String, options: List<Pair<String, String>>, selected: String, onPick: (String) -> Unit) {
    Column(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 10.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Text(title, color = DTextHi, fontSize = 15.sp, modifier = Modifier.weight(1f))
            Text(options.firstOrNull { it.second.equals(selected, true) }?.first ?: selected, color = DTextLo, fontSize = 13.sp)
        }
        Spacer(Modifier.height(8.dp))
        Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            for ((_, hex) in options) {
                val chosen = hex.equals(selected, true)
                Box(
                    Modifier.size(40.dp).clip(RoundedCornerShape(50))
                        .border(if (chosen) 3.dp else 1.dp, if (chosen) DRed else DLine, RoundedCornerShape(50))
                        .padding(5.dp).clip(RoundedCornerShape(50))
                        .background(if (hex == "astra") Color(0xFF3A0E0B) else Color(android.graphics.Color.parseColor(hex)))
                        .clickable { onPick(hex) }
                )
            }
        }
    }
}
