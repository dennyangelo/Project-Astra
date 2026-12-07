package com.openauto.dash

import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Bundle
import android.provider.Settings
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutVertically
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.Apps
import androidx.compose.material.icons.filled.Bluetooth
import androidx.compose.material.icons.filled.Build
import androidx.compose.material.icons.filled.CameraAlt
import androidx.compose.material.icons.filled.DashboardCustomize
import androidx.compose.material.icons.filled.DateRange
import androidx.compose.material.icons.filled.DeveloperBoard
import androidx.compose.material.icons.filled.Devices
import androidx.compose.material.icons.filled.DirectionsCar
import androidx.compose.material.icons.filled.Equalizer
import androidx.compose.material.icons.filled.Navigation
import androidx.compose.material.icons.filled.Science
import androidx.compose.material.icons.filled.Info
import androidx.compose.material.icons.filled.Keyboard
import androidx.compose.material.icons.filled.Language
import androidx.compose.material.icons.filled.Mic
import androidx.compose.material.icons.filled.MonitorHeart
import androidx.compose.material.icons.filled.NotificationsActive
import androidx.compose.material.icons.filled.Palette
import androidx.compose.material.icons.filled.PhoneAndroid
import androidx.compose.material.icons.filled.Security
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material.icons.filled.SettingsInputComponent
import androidx.compose.material.icons.filled.Speed
import androidx.compose.material.icons.filled.Storage
import androidx.compose.material.icons.filled.Tune
import androidx.compose.material.icons.filled.VolumeUp
import androidx.compose.material.icons.filled.Wallpaper
import androidx.compose.material.icons.filled.Wifi
import androidx.compose.material.icons.filled.WifiTethering
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.collectAsState
import androidx.compose.foundation.horizontalScroll
import androidx.compose.material.icons.filled.RecordVoiceOver
import androidx.compose.material.icons.filled.PhotoCamera
import androidx.compose.material.icons.filled.LocalPolice
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

internal enum class HomeAction { TEMPLATES, MOMENTS, SETUP_START, SETUP_ACCESS, OBD_PICK, DEMO, ARRANGE_LAYOUT }

/**
 * Which of the dashboard's settings tabs or home actions another screen asked to open.
 */
internal object SettingsRequest {
    const val EXTRA = "com.openauto.dash.OPEN_SETTINGS"
    val tab = MutableStateFlow<SettingsTab?>(null)
    val homeAction = MutableStateFlow<HomeAction?>(null)

    /** Reads [EXTRA] off an intent; true when it carried one. */
    fun take(intent: Intent?): Boolean {
        val name = intent?.getStringExtra(EXTRA) ?: return false
        intent.removeExtra(EXTRA)
        tab.value = runCatching { SettingsTab.valueOf(name) }.getOrNull() ?: SettingsTab.OVERVIEW
        return true
    }

    fun requestHomeAction(context: Context, action: HomeAction) {
        homeAction.value = action
        runCatching {
            context.startActivity(Intent(context, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP))
        }
    }
}

/**
 * "Settings": every setting of the car, the head unit and Astra in one unified
 * interface, launched from the app drawer, 3-dots menu, and Quick Settings.
 */
class AllSettingsActivity : ComponentActivity() {

    companion object {
        /** Opens on this group (ASTRA, BARS, ROAD, SOUND, CONNECT, CAR, DISPLAY, UNIT). */
        const val EXTRA_GROUP = "group"
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val initialTab = intent?.getStringExtra(SettingsRequest.EXTRA)?.let {
            runCatching { SettingsTab.valueOf(it) }.getOrNull()
        }
        setContent {
            OpenAutoDashTheme {
                val context = LocalContext.current
                var mode by remember { mutableStateOf(DashThemeStore.load(context)) }
                var appearance by remember { mutableStateOf(DashThemeStore.loadAppearance(context)) }
                var effects by remember { mutableStateOf(DashThemeStore.loadEffects(context)) }
                LaunchedEffect(Unit) { DashThemeStore.modeAsked.collect { mode = it } }
                LaunchedEffect(Unit) { DashThemeStore.appearanceAsked.collect { appearance = it } }
                DashColors.Sync(mode, appearance, effects)
                AllSettings(
                    start = intent?.getStringExtra(EXTRA_GROUP),
                    initialAstraTab = initialTab,
                    onBack = { finish() }
                )
            }
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        intent.getStringExtra(SettingsRequest.EXTRA)?.let { SettingsRequest.tab.value = runCatching { SettingsTab.valueOf(it) }.getOrNull() }
    }

    override fun finish() {
        super.finish()
        @Suppress("DEPRECATION")
        overridePendingTransition(R.anim.settings_app_enter_back, R.anim.settings_app_exit)
    }
}

private val Red = Color(0xFFFF1A12)
private val RedDeep = Color(0xFF8A0E08)
private val Panel = Color(0xFF0D0D0F)
private val PanelHi = Color(0xFF17171A)
private val Line = Color(0xFF232327)
private val TextHi = Color(0xFFF4F4F5)
private val TextLo = Color(0xFF9A9AA2)

private enum class Group(val title: String, val blurb: String, val icon: ImageVector) {
    ASTRA("Astra", "The dashboard: look, tiles, alerts, car", Icons.Filled.DashboardCustomize),
    DRIVE("Astra Drive", "3D navigation: camera, your car, the map", Icons.Filled.Navigation),
    SIM("Car simulator", "Lights, gear, doors, belts, sensors, climate by hand", Icons.Filled.Science),
    BARS("Bars & motion", "Bottom bar, visualizer, animations", Icons.Filled.Equalizer),
    ROAD("Cameras & voice", "Flitsmeister, Waze, speed cameras, the voice", Icons.Filled.CameraAlt),
    SOUND("Sound", "Volume, equalizer and DSP", Icons.Filled.VolumeUp),
    CONNECT("Connections", "Wi-Fi, Bluetooth, phone, hotspot", Icons.Filled.Wifi),
    CAR("Car & cameras", "Car settings, climate, tyres, cameras", Icons.Filled.DirectionsCar),
    DISPLAY("Display & system", "Screen, time, language, apps, storage", Icons.Filled.PhoneAndroid),
    UNIT("Head unit & root", "Voice, controller, root, modules", Icons.Filled.DeveloperBoard)
}

/** A row: what it is, what it does, and what a tap does. */
private class Item(
    val icon: ImageVector,
    val title: String,
    val detail: String,
    val action: (Context) -> Unit
)

@Composable
private fun AllSettings(start: String?, initialAstraTab: SettingsTab? = null, onBack: () -> Unit) {
    val context = LocalContext.current
    var group by remember { mutableStateOf(Group.entries.firstOrNull { it.name == start } ?: Group.ASTRA) }
    var astraTab by remember { mutableStateOf(initialAstraTab) }
    var deepStack by remember { mutableStateOf<List<Deep>>(emptyList()) }
    val requested by SettingsRequest.tab.collectAsState()
    LaunchedEffect(requested) {
        val t = requested ?: return@LaunchedEffect
        SettingsRequest.tab.value = null
        astraTab = t
        deepStack = emptyList()
    }
    BackHandler {
        when {
            deepStack.isNotEmpty() -> deepStack = deepStack.dropLast(1)
            astraTab != null -> astraTab = null
            else -> onBack()
        }
    }
    Row(
        Modifier
            .fillMaxSize()
            .background(Brush.radialGradient(listOf(Color(0xFF1C0504), Color.Black), radius = 1800f))
            .padding(16.dp)
    ) {
        Rail(
            chosen = group,
            onBack = {
                when {
                    deepStack.isNotEmpty() -> deepStack = deepStack.dropLast(1)
                    astraTab != null -> astraTab = null
                    else -> onBack()
                }
            }
        ) {
            group = it
            astraTab = null
            deepStack = emptyList()
        }
        Spacer(Modifier.width(16.dp))
        AnimatedContent(
            targetState = Triple(group, astraTab, deepStack.lastOrNull()),
            transitionSpec = {
                (fadeIn(tween(220, delayMillis = 40))).togetherWith(fadeOut(tween(120)))
            },
            modifier = Modifier.fillMaxHeight().weight(1f),
            label = "group"
        ) { (g, tab, _) ->
            if (tab != null) {
                AstraEmbeddedPane(
                    tab = tab,
                    deepStack = deepStack,
                    onDeep = { deepStack = deepStack + it },
                    onBackDeep = { deepStack = deepStack.dropLast(1) },
                    onExitTab = { astraTab = null; deepStack = emptyList() },
                    onGo = { nextTab, path, _ ->
                        astraTab = nextTab
                        deepStack = path
                    },
                    onFinishToHome = { onBack() }
                )
            } else {
                Pane(g, onOpenTab = { t -> astraTab = t; deepStack = emptyList() })
            }
        }
    }
}

@Composable
private fun AstraEmbeddedPane(
    tab: SettingsTab,
    deepStack: List<Deep>,
    onDeep: (Deep) -> Unit,
    onBackDeep: () -> Unit,
    onExitTab: () -> Unit,
    onGo: (SettingsTab, List<Deep>, Int?) -> Unit,
    onFinishToHome: () -> Unit
) {
    val context = LocalContext.current
    var mode by remember { mutableStateOf(DashThemeStore.load(context)) }
    var appearance by remember { mutableStateOf(DashThemeStore.loadAppearance(context)) }
    var effects by remember { mutableStateOf(DashThemeStore.loadEffects(context)) }
    var motionWhileDriving by remember { mutableStateOf(DashThemeStore.loadMotionWhileDriving(context)) }
    var barAutoHide by remember { mutableStateOf(DashThemeStore.loadBarAutoHide(context)) }
    var barHideSeconds by remember { mutableStateOf(DashThemeStore.loadBarHideSeconds(context)) }
    var railChoice by remember { mutableStateOf(DashThemeStore.loadRail(context)) }
    var tabsChoice by remember { mutableStateOf(DashThemeStore.loadTabs(context)) }
    val obdState = ObdBluetoothManager.connectionState.collectAsState()
    val updater = remember { UpdateManager(context) }
    val updateStatus by updater.status.collectAsState()
    val scope = rememberCoroutineScope()
    val demoOn by DemoMode.active.collectAsState()
    var bootLogo by remember { mutableStateOf(false) }

    val themeState = ThemeState(
        mode = mode,
        appearance = appearance,
        effects = effects,
        onMode = { mode = it; DashThemeStore.save(context, it) },
        onArrangeHome = {
            onFinishToHome()
            SettingsRequest.requestHomeAction(context, HomeAction.ARRANGE_LAYOUT)
        },
        onAppearance = { appearance = it; DashThemeStore.saveAppearance(context, it) },
        onEffects = { effects = it; DashThemeStore.saveEffects(context, it) },
        motionWhileDriving = motionWhileDriving,
        onMotionWhileDriving = { motionWhileDriving = it; DashThemeStore.saveMotionWhileDriving(context, it) },
        barAutoHide = barAutoHide,
        barHideSeconds = barHideSeconds,
        onBarAutoHide = { barAutoHide = it; DashThemeStore.saveBarAutoHide(context, it) },
        onBarHideSeconds = { barHideSeconds = it; DashThemeStore.saveBarHideSeconds(context, it) },
        rail = DashThemeStore.railOn(railChoice, mode),
        tabs = tabsChoice,
        onRail = { railChoice = it; DashThemeStore.saveRail(context, it) },
        onTabs = { tabsChoice = it; DashThemeStore.saveTabs(context, it) }
    )
    val model = TopBarModel(
        clock = "",
        versionName = updater.currentVersionName,
        obdConnectionState = obdState,
        editing = false,
        layout = DashLayoutStore.load(context),
        onLayout = { DashLayoutStore.save(context, it) },
        onApps = {},
        onConnectObd = {
            onFinishToHome()
            SettingsRequest.requestHomeAction(context, HomeAction.OBD_PICK)
        },
        onSplit = {},
        onToggleEdit = {},
        onTemplates = {
            onFinishToHome()
            SettingsRequest.requestHomeAction(context, HomeAction.TEMPLATES)
        },
        onSystem = {},
        onCheckUpdates = { scope.launch { updater.checkForUpdate() } },
        update = updateStatus,
        onUpdate = { updateStatus.updateInfo?.let { info -> scope.launch { updater.downloadAndInstall(info) } } },
        onDismissUpdate = { updater.dismiss() },
        setupPending = false,
        onSetup = { fromStart ->
            onFinishToHome()
            SettingsRequest.requestHomeAction(context, if (fromStart) HomeAction.SETUP_START else HomeAction.SETUP_ACCESS)
        },
        demo = demoOn,
        onDemo = { DemoMode.toggle(context) },
        onMoments = {
            onFinishToHome()
            SettingsRequest.requestHomeAction(context, HomeAction.MOMENTS)
        }
    )

    val (tabTitle, _) = tabText[tab] ?: (tab.name to "")
    Column(
        Modifier
            .fillMaxSize()
            .clip(RoundedCornerShape(26.dp))
            .background(Panel)
            .border(1.dp, Line, RoundedCornerShape(26.dp))
            .padding(20.dp)
    ) {
        if (deepStack.isEmpty()) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                modifier = Modifier.fillMaxWidth().padding(bottom = 10.dp)
            ) {
                Box(
                    Modifier.size(40.dp).clip(RoundedCornerShape(12.dp)).background(PanelHi).clickable(onClick = onExitTab),
                    contentAlignment = Alignment.Center
                ) { Icon(Icons.AutoMirrored.Filled.ArrowBack, "Back", tint = TextHi) }
                Spacer(Modifier.width(12.dp))
                Text(tabTitle, color = TextHi, fontSize = 26.sp, fontWeight = FontWeight.Bold)
            }
        }
        AstraTabPaneContent(
            tab = tab,
            theme = themeState,
            m = model,
            stack = deepStack,
            onDeep = onDeep,
            onBackDeep = onBackDeep,
            onPickObd = {
                onFinishToHome()
                SettingsRequest.requestHomeAction(context, HomeAction.OBD_PICK)
            },
            onBootLogo = { bootLogo = true },
            onGo = onGo,
            modifier = Modifier.fillMaxSize().weight(1f)
        )
    }
    if (bootLogo) BootLogoDialog(onDismiss = { bootLogo = false })
}

@Composable
private fun Rail(chosen: Group, onBack: () -> Unit, onChoose: (Group) -> Unit) {
    Column(
        Modifier
            .width(300.dp)
            .fillMaxHeight()
            .clip(RoundedCornerShape(26.dp))
            .background(Panel)
            .border(1.dp, Line, RoundedCornerShape(26.dp))
            .padding(14.dp)
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(
                Modifier.size(44.dp).clip(RoundedCornerShape(14.dp)).background(PanelHi).clickable(onClick = onBack),
                contentAlignment = Alignment.Center
            ) { Icon(Icons.AutoMirrored.Filled.ArrowBack, "Back", tint = TextHi) }
            Spacer(Modifier.width(14.dp))
            Column {
                Text("Settings", color = TextHi, fontSize = 26.sp, fontWeight = FontWeight.Bold)
                Text("Astra · head unit · car", color = TextLo, fontSize = 12.sp)
            }
        }
        Spacer(Modifier.height(18.dp))
        Column(Modifier.verticalScroll(rememberScrollState())) {
            Group.entries.forEachIndexed { i, g -> RailItem(g, g == chosen, i) { onChoose(g) } }
        }
    }
}

@Composable
private fun RailItem(g: Group, selected: Boolean, index: Int, onClick: () -> Unit) {
    // the red bar grows in on the chosen one
    val bar by animateDpAsState(if (selected) 26.dp else 0.dp, spring(dampingRatio = 0.6f, stiffness = Spring.StiffnessMediumLow), label = "bar")
    val bg by androidx.compose.animation.animateColorAsState(if (selected) Color(0xFF2A0907) else Color.Transparent, tween(220), label = "bg")
    val appear = remember { Animatable(0f) }
    LaunchedEffect(Unit) { appear.animateTo(1f, tween(360, delayMillis = 40 * index, easing = FastOutSlowInEasing)) }
    Row(
        Modifier
            .fillMaxWidth()
            .graphicsLayer { alpha = appear.value; translationX = (1f - appear.value) * -40f }
            .padding(vertical = 3.dp)
            .clip(RoundedCornerShape(16.dp))
            .background(bg)
            .clickable(onClick = onClick)
            .padding(horizontal = 10.dp, vertical = 12.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Box(Modifier.width(4.dp).height(bar).clip(RoundedCornerShape(2.dp)).background(Red))
        Spacer(Modifier.width(10.dp))
        Icon(g.icon, null, tint = if (selected) Red else TextLo, modifier = Modifier.size(24.dp))
        Spacer(Modifier.width(14.dp))
        Column {
            Text(g.title, color = TextHi, fontSize = 16.sp, fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Normal)
            Text(g.blurb, color = TextLo, fontSize = 11.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
        }
    }
}

@Composable
private fun Pane(g: Group, onOpenTab: (SettingsTab) -> Unit) {
    val context = LocalContext.current
    Column(
        Modifier
            .fillMaxSize()
            .clip(RoundedCornerShape(26.dp))
            .background(Panel)
            .border(1.dp, Line, RoundedCornerShape(26.dp))
            .verticalScroll(rememberScrollState())
            .padding(22.dp)
    ) {
        Text(g.title, color = TextHi, fontSize = 30.sp, fontWeight = FontWeight.Bold)
        Text(g.blurb, color = TextLo, fontSize = 14.sp)
        Spacer(Modifier.height(18.dp))
        when (g) {
            Group.BARS -> {
                Section("Head unit bar")
                UnitBarFxSetting()
                Spacer(Modifier.height(12.dp))
                Rows("Dashboard bars", remember { astraRows(listOf(SettingsTab.LOOK), onOpenTab) })
            }
            Group.DRIVE -> AstraDriveSettingsPane()
            Group.SIM -> CarSimSettingsPane()
            Group.ROAD -> RoadVoicePane()
            Group.UNIT -> {
                Section("Voice control")
                VoiceToggle()
                Spacer(Modifier.height(12.dp))
                Rows("Controls & root", remember { appRows(context, Group.UNIT) })
            }
            else -> {
                if (g == Group.ASTRA) Rows("Dashboard", remember { astraRows(SettingsTab.entries - SettingsTab.OVERVIEW, onOpenTab) })
                else {
                    val astra = when (g) {
                        Group.SOUND -> listOf(SettingsTab.SOUND)
                        Group.CONNECT -> listOf(SettingsTab.DEVICES)
                        Group.CAR -> listOf(SettingsTab.CAR, SettingsTab.ALERTS, SettingsTab.DRIVING)
                        Group.DISPLAY -> listOf(SettingsTab.HEAD_UNIT)
                        else -> emptyList()
                    }
                    if (g == Group.CAR) {
                        Section("CAN-bus hardware test")
                        Rows(
                            "Diagnose",
                            listOf(
                                Item(
                                    Icons.Filled.Science,
                                    "CAN Test (Live Signaal Wizard)",
                                    "Test stap-voor-stap of jouw Opel/Peugeot CAN-box knipperlichten, dimlicht, mistlicht, rem, handrem, stuur en airco echt doorgeeft.",
                                    { ctx -> ctx.startActivity(Intent(ctx, CanDiagnosticActivity::class.java)) }
                                )
                            )
                        )
                        UnitSwitchCard("Door & seat belt pop-ups (MyCar)", UnitSettingsCatalog.carPopups)
                        UnitSwitchCard("Climate", UnitSettingsCatalog.carClimate)
                        UnitSwitchCard("Car, tyres & keys", UnitSettingsCatalog.carGeneral)
                        UnitSwitchCard("Reverse camera & sensors", UnitSettingsCatalog.camera)
                    }
                    if (g == Group.DISPLAY) UnitSwitchCard("Screen & sound", UnitSettingsCatalog.display)
                    Rows("Android", remember { systemRows(g) })
                    Rows("Apps", remember { appRows(context, g) })
                    Rows("In Astra", remember { astraRows(astra, onOpenTab) })
                }
            }
        }
    }
}

@Composable
private fun Section(title: String) {
    Text(
        title.uppercase(), color = Red, fontSize = 12.sp, fontWeight = FontWeight.SemiBold, letterSpacing = 1.2.sp,
        modifier = Modifier.padding(start = 6.dp, top = 8.dp, bottom = 8.dp)
    )
}

@Composable
private fun Rows(title: String, items: List<Item>) {
    if (items.isEmpty()) return
    val context = LocalContext.current
    Section(title)
    Column(
        Modifier.fillMaxWidth().clip(RoundedCornerShape(20.dp)).background(PanelHi),
    ) {
        items.forEachIndexed { i, item ->
            val appear = remember { Animatable(0f) }
            LaunchedEffect(Unit) { appear.animateTo(1f, tween(300, delayMillis = 30 * i, easing = FastOutSlowInEasing)) }
            if (i > 0) Box(Modifier.fillMaxWidth().padding(start = 64.dp).height(1.dp).background(Line))
            Row(
                Modifier
                    .fillMaxWidth()
                    .graphicsLayer { alpha = appear.value; translationY = (1f - appear.value) * 24f }
                    .clickable { runCatching { item.action(context) } }
                    .padding(horizontal = 16.dp, vertical = 14.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Box(
                    Modifier.size(36.dp).clip(RoundedCornerShape(11.dp))
                        .background(Brush.linearGradient(listOf(Red, RedDeep))),
                    contentAlignment = Alignment.Center
                ) { Icon(item.icon, null, tint = Color.White, modifier = Modifier.size(20.dp)) }
                Spacer(Modifier.width(14.dp))
                Column(Modifier.weight(1f)) {
                    Text(item.title, color = TextHi, fontSize = 16.sp, fontWeight = FontWeight.Medium)
                    Text(item.detail, color = TextLo, fontSize = 12.sp, maxLines = 2, overflow = TextOverflow.Ellipsis)
                }
                Text("›", color = TextLo, fontSize = 22.sp, modifier = Modifier.offset(y = (-2).dp))
            }
        }
    }
    Spacer(Modifier.height(14.dp))
}

// ---- the rows ----

private val tabText = mapOf(
    SettingsTab.OVERVIEW to ("Overview" to "Most used settings at a glance"),
    SettingsTab.ALERTS to ("Alerts & 3D car" to "Door and seat belt pop-ups, warnings, voice"),
    SettingsTab.SOUND to ("Astra sound" to "Chimes, spoken alerts, media behaviour"),
    SettingsTab.LOOK to ("Look & theme" to "Red automotive theme, fonts, bars, animations"),
    SettingsTab.DASHBOARD to ("Dashboard" to "Pages, tiles and layout"),
    SettingsTab.CAR to ("Car" to "Your car, its model and 3D look"),
    SettingsTab.DIAGNOSTICS to ("Car data" to "OBD, fault codes, live readings"),
    SettingsTab.DRIVING to ("Driving" to "Navigation, speed, while-driving behaviour"),
    SettingsTab.DEVICES to ("Devices" to "OBD adapter, phone link, TPMS"),
    SettingsTab.HEAD_UNIT to ("Head unit" to "Access, home screen, unit tools, sleep"),
    SettingsTab.GENERAL to ("Astra app" to "Language, updates, backup, about")
)

private fun astraRows(tabs: List<SettingsTab>, onOpenTab: (SettingsTab) -> Unit): List<Item> = tabs.map { tab ->
    val (title, detail) = tabText[tab] ?: (tab.name to "")
    Item(tab.icon, title, detail) { onOpenTab(tab) }
}

private fun sys(action: String): (Context) -> Unit = { c ->
    c.startActivity(Intent(action).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
}

private fun systemRows(g: Group): List<Item> = when (g) {
    Group.SOUND -> listOf(Item(Icons.Filled.VolumeUp, "Sound & volume", "Android volumes and tones", sys(Settings.ACTION_SOUND_SETTINGS)))
    Group.CONNECT -> listOf(
        Item(Icons.Filled.Wifi, "Wi-Fi", "Networks and saved passwords", sys(Settings.ACTION_WIFI_SETTINGS)),
        Item(Icons.Filled.Bluetooth, "Bluetooth", "Paired phones and devices", sys(Settings.ACTION_BLUETOOTH_SETTINGS)),
        Item(Icons.Filled.WifiTethering, "Network & hotspot", "Mobile data, hotspot, VPN", sys(Settings.ACTION_WIRELESS_SETTINGS))
    )
    Group.DISPLAY -> listOf(
        Item(Icons.Filled.Wallpaper, "Display", "Brightness, wallpaper, screen", sys(Settings.ACTION_DISPLAY_SETTINGS)),
        Item(Icons.Filled.DateRange, "Date & time", "Clock, time zone, 24-hour", sys(Settings.ACTION_DATE_SETTINGS)),
        Item(Icons.Filled.Language, "Language", "System language", sys(Settings.ACTION_LOCALE_SETTINGS)),
        Item(Icons.Filled.Keyboard, "Keyboard", "Input methods", sys(Settings.ACTION_INPUT_METHOD_SETTINGS)),
        Item(Icons.Filled.Apps, "Apps", "All apps, permissions, defaults", sys(Settings.ACTION_APPLICATION_SETTINGS)),
        Item(Icons.Filled.Storage, "Storage", "Free space and files", sys(Settings.ACTION_INTERNAL_STORAGE_SETTINGS)),
        Item(Icons.Filled.Security, "Security", "Screen lock, unknown sources", sys(Settings.ACTION_SECURITY_SETTINGS)),
        Item(Icons.Filled.Build, "Developer options", "USB/ADB debugging, animation scales", sys(Settings.ACTION_APPLICATION_DEVELOPMENT_SETTINGS)),
        Item(Icons.Filled.Info, "About head unit", "Model, Android version", sys(Settings.ACTION_DEVICE_INFO_SETTINGS)),
        Item(Icons.Filled.Settings, "All Android settings", "The full system settings app", sys(Settings.ACTION_SETTINGS))
    )
    else -> emptyList()
}

private class App(val pkg: String, val title: String, val detail: String, val icon: ImageVector)

private val apps = mapOf(
    Group.SOUND to listOf(
        App("com.qf.soundeffect", "Car sound effects", "Unit equalizer, balance, fader, loudness", Icons.Filled.Equalizer),
        App("com.llsl.viper4android", "Viper4Android", "DSP effects for all audio", Icons.Filled.Tune),
        App("com.radiorubka.wdsp", "wDSP", "Speaker delays and crossovers", Icons.Filled.SettingsInputComponent)
    ),
    Group.CONNECT to listOf(
        App("com.qf.bluetooth", "Bluetooth phone", "Calls, contacts, phone pairing", Icons.Filled.Bluetooth),
        App("com.zjinnova.zlink", "ZLink", "CarPlay / Android Auto", Icons.Filled.PhoneAndroid),
        App("com.andrerinas.headunitrevived", "Headunit Revived", "Android Auto receiver", Icons.Filled.PhoneAndroid),
        App("com.carriez.flutter_hbb", "RustDesk", "Remote access to this unit", Icons.Filled.Devices)
    ),
    Group.CAR to listOf(
        App("com.qf.carsettings", "Car settings", "The unit's car / CAN settings", Icons.Filled.DirectionsCar),
        App("com.qf.vehicle", "Vehicle info", "Doors, lights and car status", Icons.Filled.DirectionsCar),
        App("com.qf.fancontrol", "Climate", "Fan and air conditioning", Icons.Filled.Tune),
        App("com.syt.tmps", "Tyre pressure", "TPMS sensors", Icons.Filled.Speed),
        App("com.qf.keystudy", "Steering wheel keys", "Learn the wheel buttons", Icons.Filled.Keyboard),
        App("org.prowl.torque", "Torque", "OBD readings", Icons.Filled.MonitorHeart),
        App("com.qf.backcar", "Reverse camera", "Camera and guide lines", Icons.Filled.CameraAlt),
        App("com.fvsm.camera", "360 / front camera", "Extra camera views", Icons.Filled.CameraAlt)
    ),
    Group.DISPLAY to listOf(
        App("com.qf.theme", "Unit themes", "The unit's own wallpapers and themes", Icons.Filled.Palette)
    ),
    Group.UNIT to listOf(
        App("com.astra.quickcontroller", "QuickController", "The floating ball: size, actions, look", Icons.Filled.Tune),
        App("com.astra.herstel", "Astra Herstel", "Repair and reinstall the Astra parts", Icons.Filled.Build),
        App("org.lsposed.manager", "LSPosed", "System modules (bar motion)", Icons.Filled.DeveloperBoard),
        App("com.topjohnwu.magisk", "Magisk", "Root access", Icons.Filled.Security),
        App("com.ceco.q.gravitybox", "GravityBox", "System tweaks", Icons.Filled.Tune),
        App("com.zacharee1.systemuituner", "SystemUI Tuner", "Hidden system settings", Icons.Filled.Tune),
        App("com.arlosoft.macrodroid", "MacroDroid", "Automations", Icons.Filled.NotificationsActive)
    )
)

private fun appRows(c: Context, g: Group): List<Item> = apps[g].orEmpty().mapNotNull { a ->
    val pm = c.packageManager
    val launch = pm.getLaunchIntentForPackage(a.pkg) ?: return@mapNotNull null
    Item(a.icon, a.title, a.detail) { ctx -> ctx.startActivity(launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) }
}

// ---- voice control (TXZ) ----

private const val TXZ_TRACE = "com.txznet.trace"
private val TXZ_CMDS = listOf(
    "component com.txznet.smartadapter/.receiver.TXZReceiver",
    "package $TXZ_TRACE",
    "package com.txznet.debugtool"
)

private fun txzInstalled(c: Context) = runCatching { c.packageManager.getApplicationInfo(TXZ_TRACE, 0); true }.getOrDefault(false)

private fun txzAutoStart(c: Context): Boolean = runCatching {
    c.packageManager.getApplicationEnabledSetting(TXZ_TRACE).let {
        it == PackageManager.COMPONENT_ENABLED_STATE_DEFAULT || it == PackageManager.COMPONENT_ENABLED_STATE_ENABLED
    }
}.getOrDefault(false)

@Composable
private fun VoiceToggle() {
    val context = LocalContext.current
    if (!txzInstalled(context)) {
        Text("No unit voice assistant installed.", color = TextLo, fontSize = 13.sp, modifier = Modifier.padding(6.dp))
        return
    }
    var on by remember { mutableStateOf(txzAutoStart(context)) }
    var busy by remember { mutableStateOf(false) }
    val scope = rememberCoroutineScope()
    Box(Modifier.fillMaxWidth().clip(RoundedCornerShape(20.dp)).background(PanelHi)) {
        SettingsToggle(
            Icons.Filled.Mic,
            "Start voice assistant by itself",
            if (on) "The Chinese TXZ voice control starts with the unit and listens."
            else "Off: TXZ stays installed and can still be opened, but no longer starts or listens by itself. Saves memory and CPU.",
            on,
            enabled = !busy
        ) { want ->
            busy = true
            scope.launch {
                val verb = if (want) "enable" else "disable-user"
                val script = TXZ_CMDS.joinToString("\n") { cmd ->
                    val target = cmd.substringAfter(' ')
                    if (cmd.startsWith("component")) "pm ${if (want) "enable" else "disable"} $target" else "pm $verb $target"
                }
                withContext(Dispatchers.IO) { runCatching { RootShell.su(null, 20, script) } }
                on = txzAutoStart(context)
                busy = false
            }
        }
    }
}

// ---- cameras, reports and the voice ----

@Composable
private fun RoadVoicePane() {
    val context = LocalContext.current
    LaunchedEffect(Unit) { SpokenEvents.load(context) }
    val spoken by SpokenEvents.on.collectAsState()
    Section("Speed cameras & reports")
    Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(20.dp)).background(PanelHi).padding(vertical = 4.dp)) {
        SettingsToggle(
            Icons.Filled.LocalPolice, "Flitsmeister & Waze reports",
            "Mobile cameras, section controls, police, wrong-way drivers and hazards that Flitsmeister or Waze report: " +
                "a glowing card over every app, a marker on the map, and said out loud. Comes from your phone through Astra Link, or from Waze on this unit.",
            SpokenEvent.TRAFFIC in spoken
        ) { SpokenEvents.set(context, SpokenEvent.TRAFFIC, it) }
        SettingsToggle(
            Icons.Filled.PhotoCamera, "Say fixed speed cameras",
            "The fixed cameras from OpenStreetMap, said 500 m before you reach one (the card and the map marker show either way). " +
                "Not allowed in every country (France, Switzerland).",
            SpokenEvent.SPEED_CAMERAS in spoken
        ) {
            SpokenEvents.set(context, SpokenEvent.SPEED_CAMERAS, it)
            if (it) SpeedCameras.startIfSpeaking(context)
        }
        SettingsToggle(
            Icons.Filled.Speed, "Say when over the limit",
            "A short line when you stay above the road's speed limit.",
            SpokenEvent.SPEED_LIMIT in spoken
        ) { SpokenEvents.set(context, SpokenEvent.SPEED_LIMIT, it) }
    }
    Spacer(Modifier.height(10.dp))
    val testRunning by TrafficTestDrive.active.collectAsState()
    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
        PillButton("Try a report") { TrafficReports.preview(context) }
        PillButton(if (testRunning) "Stop testrit" else "Simuleer testrit") {
            val starting = !TrafficTestDrive.isRunning
            TrafficTestDrive.toggle(context)
            if (starting) {
                runCatching {
                    context.startActivity(
                        Intent(context, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP)
                    )
                }
            }
        }
    }
    Spacer(Modifier.height(6.dp))
    Text(
        "On your phone: open Astra Link, allow Notification access, and turn on its Accessibility service " +
            "(it reads only Waze's and Flitsmeister's report pop-ups). Keep Flitsmeister running while you drive.",
        color = TextLo, fontSize = 12.sp, modifier = Modifier.padding(horizontal = 6.dp)
    )
    Spacer(Modifier.height(16.dp))

    Section("Voice sound")
    var preset by remember { mutableStateOf(CarVoice.preset) }
    val locale = remember { InAppNav.locale(context) }
    val sample = remember { AppLanguage.wrap(context).getString(R.string.traffic_say_in, AppLanguage.wrap(context).getString(R.string.traffic_mobile_camera), "300 m") }
    Row(Modifier.fillMaxWidth().horizontalScroll(rememberScrollState())) {
        VoicePreset.entries.forEach { p ->
            Chip(p.title, p == preset) {
                preset = p
                CarVoice.setPreset(context, p)
                CarVoice.speak(sample, locale)
            }
        }
    }
    Text(preset.detail, color = TextLo, fontSize = 12.sp, modifier = Modifier.padding(6.dp))
    Spacer(Modifier.height(10.dp))

    Section("Voice")
    var voices by remember { mutableStateOf<List<android.speech.tts.Voice>>(emptyList()) }
    LaunchedEffect(Unit) {
        repeat(20) {
            voices = CarVoice.voicesFor(locale)
            if (voices.isNotEmpty()) return@LaunchedEffect
            kotlinx.coroutines.delay(500)
        }
    }
    var chosen by remember { mutableStateOf(CarVoice.voiceName) }
    Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(20.dp)).background(PanelHi)) {
        VoiceRow("Engine's choice", "The text-to-speech engine picks", chosen == null) {
            chosen = null; CarVoice.setVoice(context, null); CarVoice.speak(sample, locale)
        }
        if (voices.isEmpty()) Text("No other ${locale.displayLanguage} voices in this unit's speech engine.", color = TextLo, fontSize = 12.sp, modifier = Modifier.padding(16.dp))
        voices.take(16).forEach { v ->
            val detail = listOfNotNull(
                v.locale.displayName,
                if (v.isNetworkConnectionRequired) "online" else "offline",
                when { v.quality >= 400 -> "very high quality"; v.quality >= 300 -> "high quality"; else -> null }
            ).joinToString(" · ")
            VoiceRow(v.name, detail, chosen == v.name) {
                chosen = v.name; CarVoice.setVoice(context, v.name); CarVoice.speak(sample, locale)
            }
        }
    }
    Spacer(Modifier.height(6.dp))
    Text(
        "The voice speaks Astra's language (Astra app, Language). Install more voices in the unit's speech engine (Android settings, Text-to-speech).",
        color = TextLo, fontSize = 12.sp, modifier = Modifier.padding(horizontal = 6.dp)
    )
    Spacer(Modifier.height(10.dp))
    VoicePackSection()
    Spacer(Modifier.height(10.dp))
    Rows("Speech engine", remember { listOf(Item(Icons.Filled.RecordVoiceOver, "Text-to-speech", "Engine, voices, speech rate (Android)", sys("com.android.settings.TTS_SETTINGS"))) })
}

/** The driver's own recordings in place of the speech engine's sentences ([VoicePack]). */
@Composable
private fun VoicePackSection() {
    val context = LocalContext.current
    val scope = androidx.compose.runtime.rememberCoroutineScope()
    LaunchedEffect(Unit) { VoicePack.load(context) }
    val files by VoicePack.files.collectAsState()
    var busy by remember { mutableStateOf(false) }
    var report by remember { mutableStateOf<String?>(null) }
    val importer = androidx.activity.compose.rememberLauncherForActivityResult(
        androidx.activity.result.contract.ActivityResultContracts.OpenDocument()
    ) { uri ->
        if (uri == null) return@rememberLauncherForActivityResult
        busy = true
        scope.launch {
            report = runCatching { VoicePack.import(context, uri) }.fold(
                { r ->
                    buildString {
                        append("${r.imported.size} recordings imported.")
                        if (r.skipped.isNotEmpty()) {
                            append(" ${r.skipped.size} skipped:")
                            r.skipped.take(12).forEach { (name, why) -> append("\n• $name: $why") }
                            if (r.skipped.size > 12) append("\n• and ${r.skipped.size - 12} more")
                        }
                    }
                },
                { "Import failed: ${it.message}" }
            )
            busy = false
        }
    }
    val exporter = androidx.activity.compose.rememberLauncherForActivityResult(
        androidx.activity.result.contract.ActivityResultContracts.CreateDocument("application/zip")
    ) { uri ->
        if (uri == null) return@rememberLauncherForActivityResult
        scope.launch {
            report = runCatching { VoicePack.exportTemplate(context, uri) }.fold(
                { "Template saved: a folder per kind of recording, each with a list of every file name and exactly what to say in it, plus a README and the whole list as a .csv." },
                { "Template not saved: ${it.message}" }
            )
        }
    }
    Section("Voice pack")
    Text(
        if (files.isEmpty()) "No voice pack: the speech engine says everything."
        else "${files.size} of Astra's sentences play from your own recordings; the rest is spoken by the engine.",
        color = TextHi, fontSize = 14.sp, modifier = Modifier.padding(horizontal = 6.dp)
    )
    Spacer(Modifier.height(4.dp))
    Text(
        "Replace Astra's voice with your own recordings: export the template, record the files its lists name " +
            "(mp3, ogg, wav, m4a, aac, opus or flac, at most 3 MB, no longer than the list says) and zip them. Importing replaces " +
            "the whole pack. Lines with a number or a name are put together from pieces, numbers, units and names " +
            "(\"Speed camera in\" + \"600\" + \"metres\"); a person's or place's name is said by the engine in between.",
        color = TextLo, fontSize = 12.sp, modifier = Modifier.padding(horizontal = 6.dp)
    )
    Spacer(Modifier.height(10.dp))
    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
        PillButton(if (busy) "Importing…" else "Import .zip") {
            if (!busy) importer.launch(arrayOf("application/zip", "application/x-zip-compressed", "application/octet-stream"))
        }
        PillButton("Export template") { exporter.launch("Astra_voicepack_template.zip") }
        if (files.isNotEmpty()) PillButton("Remove pack") {
            VoicePack.clear(context)
            report = "Voice pack removed."
        }
    }
    report?.let {
        Spacer(Modifier.height(8.dp))
        Text(it, color = TextLo, fontSize = 12.sp, modifier = Modifier.padding(horizontal = 6.dp))
    }
}

@Composable
private fun Chip(text: String, selected: Boolean, onClick: () -> Unit) {
    val bg by androidx.compose.animation.animateColorAsState(if (selected) Red else PanelHi, tween(200), label = "chip")
    Box(
        Modifier.padding(end = 10.dp).clip(RoundedCornerShape(50)).background(bg)
            .border(1.dp, if (selected) Red else Line, RoundedCornerShape(50))
            .clickable(onClick = onClick).padding(horizontal = 18.dp, vertical = 10.dp)
    ) { Text(text, color = Color.White, fontSize = 14.sp, fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Normal) }
}

@Composable
private fun PillButton(text: String, onClick: () -> Unit) {
    Box(
        Modifier.ledGlow(RoundedCornerShape(50), 0.7f).clip(RoundedCornerShape(50))
            .background(Brush.linearGradient(listOf(Red, RedDeep)))
            .clickable(onClick = onClick).padding(horizontal = 22.dp, vertical = 12.dp)
    ) { Text(text, color = Color.White, fontSize = 15.sp, fontWeight = FontWeight.SemiBold) }
}

@Composable
private fun VoiceRow(title: String, detail: String, selected: Boolean, onClick: () -> Unit) {
    Row(
        Modifier.fillMaxWidth().clickable(onClick = onClick).padding(horizontal = 16.dp, vertical = 12.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Box(
            Modifier.size(20.dp).clip(RoundedCornerShape(50)).border(2.dp, if (selected) Red else TextLo, RoundedCornerShape(50)),
            contentAlignment = Alignment.Center
        ) { if (selected) Box(Modifier.size(10.dp).clip(RoundedCornerShape(50)).background(Red)) }
        Spacer(Modifier.width(14.dp))
        Column(Modifier.weight(1f)) {
            Text(title, color = TextHi, fontSize = 15.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
            Text(detail, color = TextLo, fontSize = 12.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
        }
    }
}
