package com.openauto.dash

import android.content.Intent
import android.net.Uri
import android.provider.Settings
import android.speech.RecognizerIntent
import android.widget.Toast
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AddLink
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Download
import androidx.compose.material.icons.filled.QrCodeScanner
import androidx.compose.material.icons.filled.Layers
import androidx.compose.material.icons.filled.Link
import androidx.compose.material.icons.filled.Mic
import androidx.compose.material.icons.filled.Notifications
import androidx.compose.material.icons.filled.MyLocation
import androidx.compose.material.icons.filled.PhoneAndroid
import androidx.compose.material.icons.filled.VolumeUp
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.google.zxing.BarcodeFormat
import com.google.zxing.EncodeHintType
import com.google.zxing.qrcode.QRCodeWriter
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.graphics.Brush
import com.openauto.dash.link.ActionResult
import com.openauto.dash.link.ConversationLine
import com.openauto.dash.link.PairingOffer
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import java.text.DateFormat
import java.util.Date

/*
 * The phone link's screens: the sheet a phone message opens (hear it, answer
 * it with a quick reply or by voice), and Settings → Phone with the pairing
 * code the companion app scans.
 */

/** How long a reply / mark-as-read / dismiss may wait for the phone's answer. */
private const val SEND_TIMEOUT_MS = 20_000L

/** A phone notification, opened from the Notifications card. */
@Composable
internal fun PhoneMessageSheet(item: NotifItem, onDismiss: () -> Unit) {
    val context = LocalContext.current
    val locale = LocalConfiguration.current.locales[0]
    val connected = PhoneLink.state.collectAsState().value is PhoneLinkState.Connected
    val phoneKey = NotificationFeed.phoneKey(item.key)
    var draft by remember { mutableStateOf<String?>(null) }
    var sending by remember { mutableStateOf(false) }
    var problem by remember { mutableStateOf<String?>(null) }
    val quickReplies = listOf(
        stringResource(R.string.phone_quick_1), stringResource(R.string.phone_quick_2), stringResource(R.string.phone_quick_3)
    )
    val failed = stringResource(R.string.phone_failed)
    val noLink = stringResource(R.string.phone_no_link)

    LaunchedEffect(phoneKey) {
        PhoneLink.results.collect { r ->
            if (r.key != phoneKey) return@collect
            sending = false
            when {
                !r.ok -> problem = failed
                r.action == ActionResult.Action.REPLY -> {
                    Toast.makeText(context, R.string.phone_sent, Toast.LENGTH_SHORT).show()
                    onDismiss()
                }
                else -> {
                    NotificationFeed.remove(item.key)
                    onDismiss()
                }
            }
        }
    }

    fun sent(ok: Boolean) {
        problem = if (ok) null else noLink
        sending = ok
    }

    // The phone's answer may never come: the link dropped, or it went unheard.
    LaunchedEffect(sending, connected) {
        if (!sending) return@LaunchedEffect
        if (!connected) {
            sending = false
            problem = noLink
            return@LaunchedEffect
        }
        delay(SEND_TIMEOUT_MS)
        sending = false
        problem = failed
    }

    val dictate = rememberLauncherForActivityResult(ActivityResultContracts.StartActivityForResult()) { result ->
        result.data?.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS)?.firstOrNull()?.takeIf { it.isNotBlank() }?.let { draft = it }
    }
    val dictation = remember {
        Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
            .putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
            .putExtra(RecognizerIntent.EXTRA_LANGUAGE, locale.toLanguageTag())
            .takeIf { it.resolveActivity(context.packageManager) != null }
    }
    val lines = item.messages.ifEmpty { listOf(ConversationLine("", item.text, item.postedAt)) }
    // What was dictated and its Send button come last, under the fold on a 720-pixel screen: after
    // Google's listening screen closed, nothing seemed to have happened (#178). Brought into view.
    val scroll = rememberScrollState()
    LaunchedEffect(draft, scroll.maxValue) { if (draft != null) scroll.animateScrollTo(scroll.maxValue) }
    val spoken = spokenMessage(item)

    AlertDialog(
        modifier = Modifier.keepClearOfWindows().astraDialogFrame(),
        onDismissRequest = onDismiss,
        containerColor = DashColors.Card,
        title = {
            Row(verticalAlignment = Alignment.CenterVertically) {
                val bmp = item.icon
                if (bmp != null) Image(bmp.asImageBitmap(), contentDescription = null, modifier = Modifier.size(36.dp).clip(RoundedCornerShape(9.dp)))
                else Icon(Icons.Filled.Notifications, contentDescription = null, tint = DashColors.Muted, modifier = Modifier.size(36.dp))
                Spacer(Modifier.width(12.dp))
                Column {
                    Text(item.title.ifEmpty { item.appLabel }, color = DashColors.TextPrimary, maxLines = 1, overflow = TextOverflow.Ellipsis)
                    Text(item.appLabel, color = DashColors.Muted, style = MaterialTheme.typography.labelMedium)
                }
            }
        },
        text = {
            Column(
                modifier = Modifier.heightIn(max = 470.dp).verticalScroll(scroll),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                lines.forEach { l ->
                    Column {
                        if (l.sender.isNotEmpty() && l.sender != item.title) {
                            Text(l.sender, color = DashColors.AccentInk, fontWeight = FontWeight.SemiBold, style = MaterialTheme.typography.labelMedium)
                        }
                        Text(l.text, color = DashColors.TextPrimary, style = MaterialTheme.typography.bodyLarge)
                    }
                }
                if (item.canReply) {
                    HorizontalDivider(color = DashColors.Line)
                    Label(stringResource(R.string.phone_quick_replies))
                    quickReplies.forEach { text ->
                        OutlinedButton(
                            onClick = { sent(PhoneLink.reply(item.key, text)) },
                            enabled = connected && !sending,
                            modifier = Modifier.fillMaxWidth().heightIn(min = 52.dp)
                        ) { Text(text, color = DashColors.TextPrimary) }
                    }
                    if (dictation != null) {
                        Button(
                            onClick = { draft = null; runCatching { dictate.launch(dictation) } },
                            enabled = connected && !sending,
                            colors = buttonColors(),
                            modifier = Modifier.fillMaxWidth().heightIn(min = 52.dp)
                        ) {
                            Icon(Icons.Filled.Mic, contentDescription = null)
                            Spacer(Modifier.width(8.dp))
                            Text(stringResource(R.string.phone_dictate))
                        }
                    }
                    draft?.let { text ->
                        Text("« $text »", color = DashColors.TextPrimary, style = MaterialTheme.typography.bodyLarge)
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Button(
                                onClick = { sent(PhoneLink.reply(item.key, text)) },
                                enabled = connected && !sending,
                                colors = buttonColors()
                            ) { Text(stringResource(R.string.phone_send)) }
                            Spacer(Modifier.width(8.dp))
                            TextButton(onClick = { draft = null }) { Text(stringResource(R.string.dash_cancel), color = DashColors.Muted) }
                        }
                    }
                }
                if (sending) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        CircularProgressIndicator(color = DashColors.Accent, modifier = Modifier.size(20.dp))
                        Spacer(Modifier.width(10.dp))
                        Text(stringResource(R.string.phone_sending), color = DashColors.TextSecondary)
                    }
                }
                problem?.let { Text(it, color = DashColors.Warning, style = MaterialTheme.typography.bodyMedium) }
            }
        },
        confirmButton = {
            TextButton(onClick = {
                CarVoice.setContext(context)
                CarVoice.speak(spoken, locale)
            }) {
                Icon(Icons.Filled.VolumeUp, contentDescription = null, tint = DashColors.Accent)
                Spacer(Modifier.width(6.dp))
                Text(stringResource(R.string.phone_read_aloud), color = DashColors.AccentInk)
            }
        },
        dismissButton = {
            Row {
                if (item.canMarkRead) {
                    TextButton(onClick = { sent(PhoneLink.markRead(item.key)) }, enabled = connected && !sending) {
                        Text(stringResource(R.string.phone_mark_read), color = DashColors.TextSecondary)
                    }
                }
                TextButton(onClick = { sent(PhoneLink.dismiss(item.key)) }, enabled = connected && !sending) {
                    Text(stringResource(R.string.phone_clear), color = DashColors.TextSecondary)
                }
                TextButton(onClick = onDismiss) { Text(stringResource(R.string.dash_close), color = DashColors.Muted) }
            }
        }
    )
}

/** Settings → Phone: the link's state, the paired phones, and pairing a new one. */
@Composable
internal fun PhonePane() {
    val context = LocalContext.current
    val state by PhoneLink.state.collectAsState()
    val phones by PhoneLink.phones.collectAsState()
    val carrier by PhoneLink.carrier.collectAsState()
    var pairing by remember { mutableStateOf(false) }
    var forgetting by remember { mutableStateOf<PairedPhone?>(null) }

    SettingsSection(stringResource(R.string.settings_section_phone))
    val (title, detail) = when (val s = state) {
        is PhoneLinkState.Connected -> stringResource(R.string.phone_status_connected, s.phoneName) to stringResource(R.string.phone_status_connected_detail)
        PhoneLinkState.Searching -> stringResource(R.string.phone_status_searching) to stringResource(searchingDetail(carrier))
        PhoneLinkState.Unpaired -> stringResource(R.string.phone_status_unpaired) to stringResource(R.string.phone_status_unpaired_detail)
    }
    // A status, not a setting: on a panel of its own, so it is not taken for a row to tap.
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clip(DashShape.Medium)
            .background(DashColors.CardHi.copy(alpha = DashColors.CardHi.alpha * 0.5f))
            .padding(horizontal = 16.dp, vertical = 14.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Icon(
            if (state is PhoneLinkState.Connected) Icons.Filled.CheckCircle else Icons.Filled.PhoneAndroid, contentDescription = null,
            tint = if (state is PhoneLinkState.Connected) DashColors.Good else DashColors.TextSecondary, modifier = Modifier.size(28.dp)
        )
        Spacer(Modifier.width(14.dp))
        Column(Modifier.weight(1f)) {
            Text(title, color = DashColors.TextPrimary, style = MaterialTheme.typography.bodyLarge)
            Text(detail, color = DashColors.TextSecondary, style = MaterialTheme.typography.bodySmall)
            if (state !is PhoneLinkState.Connected) LinkAttemptLine()
        }
    }
    Spacer(Modifier.height(8.dp))

    phones.forEach { phone ->
        Row(
            modifier = Modifier.fillMaxWidth().heightIn(min = 56.dp).padding(horizontal = 12.dp, vertical = 6.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Icon(Icons.Filled.PhoneAndroid, contentDescription = null, tint = DashColors.TextSecondary, modifier = Modifier.size(24.dp))
            Spacer(Modifier.width(14.dp))
            Column(Modifier.weight(1f)) {
                Text(phone.name.ifEmpty { stringResource(R.string.phone_unnamed) }, color = DashColors.TextPrimary, style = MaterialTheme.typography.bodyLarge)
                Text(
                    if (phone.forgotten) stringResource(R.string.phone_forgotten)
                    else stringResource(R.string.phone_paired_on, DateFormat.getDateInstance().format(Date(phone.pairedAt))),
                    color = if (phone.forgotten) DashColors.Warning else DashColors.TextSecondary,
                    style = MaterialTheme.typography.bodySmall
                )
            }
            // Removed on the phone already: nothing is lost by forgetting it here.
            TextButton(onClick = { if (phone.forgotten) PhoneLink.forget(context, phone.id) else forgetting = phone }) {
                Text(stringResource(R.string.phone_forget), color = DashColors.AccentInk)
            }
        }
        HorizontalDivider(color = DashColors.Line, modifier = Modifier.padding(horizontal = 12.dp))
    }

    SettingsRow(Icons.Filled.AddLink, stringResource(R.string.phone_pair), stringResource(R.string.phone_pair_detail)) { pairing = true }

    // The profile chooser is Astra's own: it no longer needs the Auto app installed.
    var choosingProfile by remember { mutableStateOf(false) }
    var profileTick by remember { mutableStateOf(0) }
    SettingsRow(
        Icons.Filled.PhoneAndroid,
        "Choose profile",
        "Active: ${remember(profileTick) { CarSyncConfig.activeProfileLabel(context) }}"
    ) { choosingProfile = true }
    if (choosingProfile) ChooseProfileDialog(
        onDismiss = { choosingProfile = false },
        onChosen = { profileTick++ },
    )

    val activeProfile = remember(profileTick) { CarSyncConfig.activeProfileLabel(context) }
    var linkedGoogle by remember(activeProfile) { mutableStateOf(CarSyncConfig.googleAccountForProfile(context, activeProfile)) }
    var pickingGoogle by remember { mutableStateOf(false) }
    SettingsRow(
        Icons.Filled.PhoneAndroid,
        "YouTube Google Account",
        if (linkedGoogle.isNotBlank()) "$activeProfile -> $linkedGoogle" else "Link a Google account to $activeProfile"
    ) { pickingGoogle = true }
    if (pickingGoogle) {
        val accounts = remember { CarSyncConfig.googleAccountsOnUnit(context) }
        AlertDialog(
            modifier = Modifier.astraDialogFrame(),
            onDismissRequest = { pickingGoogle = false },
            containerColor = MaterialTheme.colorScheme.surface,
            title = { Text("YouTube account ($activeProfile)", color = MaterialTheme.colorScheme.onSurface) },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    if (accounts.isEmpty()) {
                        Text("No Google accounts found on this headunit. Add one in Android Settings -> Accounts.", color = DashColors.Muted)
                    } else {
                        accounts.forEach { email ->
                            TextButton(
                                onClick = {
                                    CarSyncConfig.setGoogleAccountForProfile(context, activeProfile, email)
                                    linkedGoogle = email
                                    pickingGoogle = false
                                },
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Text(email, color = if (email == linkedGoogle) DashColors.AccentInk else MaterialTheme.colorScheme.onSurface)
                            }
                        }
                    }
                }
            },
            confirmButton = {
                TextButton(onClick = { pickingGoogle = false }) {
                    Text("Close", color = DashColors.Muted)
                }
            }
        )
    }

    Spacer(Modifier.height(8.dp))
    SettingsSection("Astra Link Sync")
    YouTubeCastCard(enabledHere = !CarSyncConfig.nativeLinkSync(context))
    // the old phone sync (the Link app opens here what plays on the phone), one switch for YouTube
    // and YouTube Music, instead of the cast receiver above
    var nativeSync by remember { mutableStateOf(CarSyncConfig.nativeLinkSync(context)) }
    SettingsToggle(
        Icons.Filled.PhoneAndroid,
        "Native Opel Link YT & YTMusic sync (Beta)",
        "In plaats van YT Cast: wat je op de telefoon in YouTube / YouTube Music afspeelt opent hier vanzelf en blijft gelijk lopen.",
        nativeSync
    ) { nativeSync = it; CarSyncConfig.setNativeLinkSync(context, it) }

    var ytTheater by remember { mutableStateOf(MediaMapStage.youtubeTheaterEnabled(context)) }
    SettingsToggle(
        Icons.Filled.PhoneAndroid,
        "YouTube 2.7x Fullscreen (3-Modus Theater)",
        "Opent YouTube schermvullend (zonder PiP) met GTA-minimap & kaart-widget via onderste pil",
        ytTheater
    ) { ytTheater = it; MediaMapStage.setYoutubeTheaterEnabled(context, it) }

    var wazeSync by remember { mutableStateOf(CarSyncConfig.wazeRouteSync(context)) }
    SettingsToggle(
        Icons.Filled.MyLocation,
        "Waze Route Sync",
        "Automatically start routes typed on phone in headunit Waze",
        wazeSync
    ) { wazeSync = it; CarSyncConfig.setWazeRouteSync(context, it) }

    var autoKb by remember { mutableStateOf(CarSyncConfig.autoKeyboard(context)) }
    SettingsToggle(
        Icons.Filled.AddLink,
        "Phone Keyboard Sync",
        "Open Astra Link keyboard on phone when headunit text input opens",
        autoKb
    ) { autoKb = it; CarSyncConfig.setAutoKeyboard(context, it) }

    var callsUnit by remember { mutableStateOf(CarSyncConfig.callsOverUnit(context)) }
    SettingsToggle(
        Icons.Filled.PhoneAndroid,
        "Calls over Headunit",
        "Answer and control phone calls from either phone or headunit",
        callsUnit
    ) { callsUnit = it; CarSyncConfig.setCallsOverUnit(context, it) }

    // Bluetooth, the hotspot, or Bluetooth first and the hotspot after ([LinkCarrier]).
    Text(
        stringResource(R.string.phone_carrier) + " · " + stringResource(carrierDetail(carrier)),
        color = DashColors.TextSecondary, style = MaterialTheme.typography.bodyMedium,
        modifier = Modifier.padding(start = 12.dp, top = 8.dp)
    )
    ChoiceRow(
        options = listOf(
            LinkCarrier.AUTO to stringResource(R.string.phone_carrier_auto),
            LinkCarrier.BLUETOOTH to stringResource(R.string.phone_carrier_bluetooth),
            LinkCarrier.WIFI to stringResource(R.string.phone_carrier_wifi)
        ),
        selected = { it == carrier },
        onPick = { PhoneLink.setCarrier(context, it) }
    )

    // The phone's GPS in place of this unit's ([PhoneGps]).
    if (phones.isNotEmpty()) {
        val useGps by PhoneGps.enabled.collectAsState()
        val gpsInUse = PhoneGps.inUse.collectAsState().value
        val gpsRefused by PhoneGps.refused.collectAsState()
        val gpsDetail = when {
            !useGps -> stringResource(R.string.phone_gps_detail)
            gpsRefused -> stringResource(R.string.phone_gps_refused)
            gpsInUse != null -> stringResource(R.string.phone_gps_in_use, gpsInUse.used)
            state is PhoneLinkState.Connected -> stringResource(R.string.phone_gps_waiting)
            else -> stringResource(R.string.phone_gps_detail)
        }
        SettingsToggle(Icons.Filled.MyLocation, stringResource(R.string.phone_gps), gpsDetail, useGps) { PhoneGps.setEnabled(context, it) }
        // The unit's own notifications next to the phone's, or the phone's only (#123).
        var unitNotifs by remember { mutableStateOf(NotificationFeed.showsUnit(context)) }
        SettingsToggle(Icons.Filled.Notifications, stringResource(R.string.phone_unit_notifs), stringResource(R.string.phone_unit_notifs_detail), unitNotifs) {
            unitNotifs = it
            NotificationFeed.setShowsUnit(context, it)
        }
    }

    // Calls show in their own window over other apps; without that, only over the launcher.
    val scope = rememberCoroutineScope()
    var overlayAllowed by remember { mutableStateOf(Settings.canDrawOverlays(context)) }
    LaunchedEffect(Unit) {
        while (true) {
            overlayAllowed = Settings.canDrawOverlays(context)
            delay(2_000)
        }
    }
    if (phones.isNotEmpty() && !overlayAllowed) {
        SettingsRow(Icons.Filled.Layers, stringResource(R.string.phone_overlay), stringResource(R.string.phone_overlay_detail)) {
            scope.launch {
                overlayAllowed = PipAnchor.grantOverlayPermission(context)
                if (!overlayAllowed) {
                    context.launchSafely(Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:${context.packageName}")))
                }
            }
        }
    }

    if (pairing) PhonePairingDialog(onDismiss = { pairing = false })
    forgetting?.let { phone ->
        ConfirmDialog(
            title = stringResource(R.string.phone_forget_title, phone.name.ifEmpty { stringResource(R.string.phone_unnamed) }),
            body = stringResource(R.string.phone_forget_body),
            action = stringResource(R.string.phone_forget),
            onConfirm = { PhoneLink.forget(context, phone.id); forgetting = null },
            onDismiss = { forgetting = null }
        )
    }
}

/** How to let the head unit reach the phone, for the way it looks for it. */
private fun searchingDetail(carrier: LinkCarrier) = when (carrier) {
    LinkCarrier.AUTO -> R.string.phone_status_searching_detail
    LinkCarrier.BLUETOOTH -> R.string.phone_status_searching_bluetooth_detail
    LinkCarrier.WIFI -> R.string.phone_status_searching_wifi_detail
}

private fun pairStep2(carrier: LinkCarrier) = when (carrier) {
    LinkCarrier.AUTO -> R.string.phone_pair_step2
    LinkCarrier.BLUETOOTH -> R.string.phone_pair_step2_bluetooth
    LinkCarrier.WIFI -> R.string.phone_pair_step2_wifi
}

private fun carrierDetail(carrier: LinkCarrier) = when (carrier) {
    LinkCarrier.AUTO -> R.string.phone_carrier_auto_detail
    LinkCarrier.BLUETOOTH -> R.string.phone_carrier_bluetooth_detail
    LinkCarrier.WIFI -> R.string.phone_carrier_wifi_detail
}

/** The companion's Play edition package (companion/build.gradle.kts): its Google Play listing. */
private const val COMPANION_PACKAGE = "com.dashwheel.companion"

/** The pairing dialog's steps: the question first, then the app's download or the pairing code. */
private enum class PairStep { ASK, DOWNLOAD, PAIR }

/**
 * Pairing a phone, in steps: "Do you already have Astra Link?" with two choices. Download
 * shows the app's code to scan with the phone's camera, with "Pair your phone" under it; Connect
 * goes straight to the pairing code. Closes on its own once the phone has used the code.
 */
@Composable
internal fun PhonePairingDialog(onDismiss: () -> Unit) {
    var step by remember { mutableStateOf(PairStep.ASK) }
    when (step) {
        PairStep.ASK -> PairAskDialog(onDownload = { step = PairStep.DOWNLOAD }, onConnect = { step = PairStep.PAIR }, onDismiss = onDismiss)
        PairStep.DOWNLOAD -> PairDownloadDialog(onPair = { step = PairStep.PAIR }, onBack = { step = PairStep.ASK }, onDismiss = onDismiss)
        PairStep.PAIR -> PairCodeDialog(onDismiss = onDismiss)
    }
}

/** Where the phone gets Astra Link: the GitHub release's APK, or the Play edition on Google Play. */
@Composable
private fun companionDownload(): String = remember {
    if (Edition.play) PLAY_LISTING + COMPANION_PACKAGE
    else "https://github.com/${BuildConfig.GITHUB_OWNER}/${BuildConfig.GITHUB_REPO}/releases/latest/download/${UpdateManager.COMPANION_APK_NAME}"
}

@Composable
private fun PairAskDialog(onDownload: () -> Unit, onConnect: () -> Unit, onDismiss: () -> Unit) {
    AlertDialog(
        modifier = Modifier.keepClearOfWindows().astraDialogFrame(),
        onDismissRequest = onDismiss,
        containerColor = DashColors.Card,
        title = { TitleWithHelp(stringResource(R.string.phone_pair_ask_title), WikiPage.PHONE_COMPANION) },
        text = {
            Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                Text(stringResource(R.string.phone_pair_ask_body), color = DashColors.TextSecondary, style = MaterialTheme.typography.bodyMedium)
                Row(horizontalArrangement = Arrangement.spacedBy(14.dp)) {
                    PairChoice(
                        Icons.Filled.Download, stringResource(R.string.phone_pair_choice_download),
                        stringResource(R.string.phone_pair_choice_download_detail), Modifier.weight(1f), onDownload
                    )
                    PairChoice(
                        Icons.Filled.QrCodeScanner, stringResource(R.string.phone_pair_choice_connect),
                        stringResource(R.string.phone_pair_choice_connect_detail), Modifier.weight(1f), onConnect, primary = true
                    )
                }
            }
        },
        confirmButton = {
            TextButton(onClick = onDismiss) { Text(stringResource(R.string.dash_cancel), color = DashColors.AccentInk) }
        }
    )
}

/** One of the two answers: a tall card with an icon, a title and a line under it. */
@Composable
private fun PairChoice(
    icon: androidx.compose.ui.graphics.vector.ImageVector, title: String, detail: String,
    modifier: Modifier, onClick: () -> Unit, primary: Boolean = false
) {
    val accent = DashColors.Accent
    Column(
        modifier
            .clip(RoundedCornerShape(18.dp))
            .background(if (primary) accent.copy(alpha = 0.16f) else DashColors.CardHi)
            .drawBehind {
                drawRoundRect(
                    accent.copy(alpha = if (primary) 0.85f else 0.35f), cornerRadius = CornerRadius(18.dp.toPx()),
                    style = androidx.compose.ui.graphics.drawscope.Stroke(width = 1.5.dp.toPx())
                )
            }
            .clickable(onClick = onClick)
            .padding(horizontal = 16.dp, vertical = 20.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        Icon(icon, contentDescription = null, tint = if (primary) accent else DashColors.TextPrimary, modifier = Modifier.size(40.dp))
        Text(title, color = DashColors.TextPrimary, style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.SemiBold, textAlign = TextAlign.Center)
        Text(detail, color = DashColors.Muted, style = MaterialTheme.typography.bodySmall, textAlign = TextAlign.Center)
    }
}

@Composable
private fun PairDownloadDialog(onPair: () -> Unit, onBack: () -> Unit, onDismiss: () -> Unit) {
    val download = companionDownload()
    AlertDialog(
        modifier = Modifier.keepClearOfWindows().astraDialogFrame(),
        onDismissRequest = onDismiss,
        containerColor = DashColors.Card,
        title = { Text(stringResource(R.string.phone_pair_download_title), color = DashColors.TextPrimary) },
        text = {
            Column(
                Modifier.verticalScroll(rememberScrollState()),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Text(stringResource(R.string.phone_pair_download_body), color = DashColors.TextSecondary, style = MaterialTheme.typography.bodyMedium, textAlign = TextAlign.Center)
                QrCode(download, Modifier.width(240.dp))
                QrCaption(stringResource(R.string.phone_pair_qr_download), primary = false)
                Button(onClick = onPair, colors = androidx.compose.material3.ButtonDefaults.buttonColors(containerColor = DashColors.Accent)) {
                    Icon(Icons.Filled.QrCodeScanner, contentDescription = null, modifier = Modifier.size(20.dp))
                    Spacer(Modifier.width(8.dp))
                    Text(stringResource(R.string.phone_pair_your_phone))
                }
            }
        },
        confirmButton = { TextButton(onClick = onDismiss) { Text(stringResource(R.string.dash_cancel), color = DashColors.AccentInk) } },
        dismissButton = { TextButton(onClick = onBack) { Text(stringResource(R.string.phone_pair_back), color = DashColors.Muted) } }
    )
}

/** The pairing code (the app is on the phone). */
@Composable
private fun PairCodeDialog(onDismiss: () -> Unit) {
    val context = LocalContext.current
    // Begun once the dialog is on screen, not while it is composed: a composition thrown away
    // before it applied would leave a code pending that nothing cancels.
    var offer by remember { mutableStateOf<PairingOffer?>(null) }
    DisposableEffect(Unit) {
        val begun = PhoneLink.beginPairing(context)
        offer = begun
        onDispose { if (PhoneLink.pending.value?.id == begun.id) PhoneLink.cancelPairing() }
    }
    val phones by PhoneLink.phones.collectAsState()
    val carrier by PhoneLink.carrier.collectAsState()
    val current = offer ?: return
    val paired = phones.firstOrNull { it.id == current.id }

    AlertDialog(
        modifier = Modifier.keepClearOfWindows().astraDialogFrame(),
        onDismissRequest = onDismiss,
        containerColor = DashColors.Card,
        title = { TitleWithHelp(stringResource(R.string.phone_pair_title), WikiPage.PHONE_COMPANION) },
        text = {
            if (paired != null) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(Icons.Filled.CheckCircle, contentDescription = null, tint = DashColors.Good, modifier = Modifier.size(40.dp))
                    Spacer(Modifier.width(14.dp))
                    Text(stringResource(R.string.phone_pair_done, paired.name.ifEmpty { stringResource(R.string.phone_unnamed) }),
                        color = DashColors.TextPrimary, style = MaterialTheme.typography.titleMedium)
                }
            } else {
                // Scrolls: on a short or upright screen the code and the waiting line fell off the bottom.
                Row(Modifier.verticalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(20.dp)) {
                    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                        Text(stringResource(pairStep2(carrier)), color = DashColors.TextSecondary, style = MaterialTheme.typography.bodyMedium)
                        Text(stringResource(R.string.phone_pair_step3), color = DashColors.TextSecondary, style = MaterialTheme.typography.bodyMedium)
                        // For a phone whose camera can't read the QR (issue: water-damaged camera).
                        // Above the QR so it stays on screen when the dialog is short.
                        current.code?.let { code ->
                            QrCaption(stringResource(R.string.phone_pair_typed), primary = false)
                            Text(
                                code, color = DashColors.TextPrimary, fontFamily = FontFamily.Monospace,
                                style = MaterialTheme.typography.titleMedium, textAlign = TextAlign.Center,
                                modifier = Modifier.fillMaxWidth()
                            )
                        }
                        QrCode(current.toUri(), Modifier.width(280.dp).align(Alignment.CenterHorizontally))
                        QrCaption(stringResource(R.string.phone_pair_qr_pair), primary = true)
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            CircularProgressIndicator(color = DashColors.Accent, modifier = Modifier.size(18.dp))
                            Spacer(Modifier.width(10.dp))
                            Text(stringResource(R.string.phone_pair_waiting), color = DashColors.Muted, style = MaterialTheme.typography.bodySmall)
                        }
                        LinkAttemptLine()
                    }
                }
            }
        },
        confirmButton = {
            TextButton(onClick = onDismiss) {
                Text(stringResource(if (paired != null) R.string.phone_done else R.string.dash_cancel), color = DashColors.AccentInk)
            }
        }
    )
}

@Composable
private fun QrCaption(text: String, primary: Boolean) {
    Text(
        text,
        color = if (primary) DashColors.Accent else DashColors.Muted,
        fontWeight = if (primary) FontWeight.SemiBold else FontWeight.Normal,
        style = MaterialTheme.typography.labelLarge,
        modifier = Modifier.fillMaxWidth(),
        textAlign = TextAlign.Center
    )
}

/**
 * A QR code as wide as it is given, in the Astra look and still easy to scan: rounded black
 * modules on white with their quiet zone, the three finder eyes in deep Astra red, and around
 * it a red frame with scanner corners.
 */
@Composable
internal fun QrCode(text: String, modifier: Modifier = Modifier) {
    val matrix = remember(text) {
        QRCodeWriter().encode(text, BarcodeFormat.QR_CODE, 0, 0, mapOf(EncodeHintType.MARGIN to 2))
    }
    val accent = DashColors.Accent
    Box(
        modifier
            .aspectRatio(1f)
            .drawBehind {
                // scanner corners just outside the card, and a soft red glow behind it
                drawRoundRect(
                    Brush.radialGradient(listOf(accent.copy(alpha = 0.28f), Color.Transparent), radius = size.maxDimension * 0.75f),
                    cornerRadius = CornerRadius(22.dp.toPx()),
                )
                val l = size.minDimension * 0.16f
                val w = 3.dp.toPx()
                val o = w / 2
                val path = androidx.compose.ui.graphics.Path().apply {
                    moveTo(o, l); lineTo(o, o); lineTo(l, o)
                    moveTo(size.width - l, o); lineTo(size.width - o, o); lineTo(size.width - o, l)
                    moveTo(size.width - o, size.height - l); lineTo(size.width - o, size.height - o); lineTo(size.width - l, size.height - o)
                    moveTo(l, size.height - o); lineTo(o, size.height - o); lineTo(o, size.height - l)
                }
                drawPath(path, accent, style = androidx.compose.ui.graphics.drawscope.Stroke(width = w, cap = androidx.compose.ui.graphics.StrokeCap.Round, join = androidx.compose.ui.graphics.StrokeJoin.Round))
            }
            .padding(10.dp)
    ) {
        Canvas(Modifier.fillMaxSize().clip(RoundedCornerShape(14.dp)).background(Color.White)) {
            val cells = matrix.width
            val cell = size.minDimension / cells
            val margin = 2
            val inner = cells - 2 * margin
            val far = inner - 7 until inner
            fun eye(x: Int, y: Int): Boolean {
                val ix = x - margin; val iy = y - margin
                return (ix in 0..6 && iy in 0..6) || (ix in far && iy in 0..6) || (ix in 0..6 && iy in far)
            }
            val dot = CornerRadius(cell * 0.38f)
            for (y in 0 until cells) {
                for (x in 0 until cells) {
                    if (!matrix[x, y] || eye(x, y)) continue
                    drawRoundRect(Color.Black, Offset(x * cell + cell * 0.06f, y * cell + cell * 0.06f), Size(cell * 0.88f, cell * 0.88f), dot)
                }
            }
            // the finder eyes: a rounded ring and a rounded centre, in a red dark enough for any camera
            val eyeRed = Color(0xFFB00F0A)
            for ((ex, ey) in listOf(margin to margin, margin + inner - 7 to margin, margin to margin + inner - 7)) {
                val o = Offset(ex * cell, ey * cell)
                drawRoundRect(eyeRed, o + Offset(cell * 0.5f, cell * 0.5f), Size(cell * 6f, cell * 6f), CornerRadius(cell * 1.6f),
                    style = androidx.compose.ui.graphics.drawscope.Stroke(width = cell))
                drawRoundRect(eyeRed, o + Offset(cell * 2f, cell * 2f), Size(cell * 3f, cell * 3f), CornerRadius(cell * 0.9f))
            }
        }
    }
}

/** The link's last try (see [PhoneLink.lastAttempt]), small, for when it does not come up. */
@Composable
private fun LinkAttemptLine() {
    val line = PhoneLink.lastAttempt.collectAsState().value ?: return
    Text(
        line,
        color = DashColors.Muted,
        style = MaterialTheme.typography.labelSmall.copy(fontFamily = androidx.compose.ui.text.font.FontFamily.Monospace),
        maxLines = 2
    )
}

/**
 * Which phone is the profile in use: every phone this unit knows, one row each, the active one
 * marked. Tapping one makes it the profile and looks for that phone now. [onPair] adds a
 * "Pair a phone" button (from the side bar, where there is no settings row for it).
 */
@Composable
internal fun ChooseProfileDialog(onDismiss: () -> Unit, onChosen: () -> Unit = {}, onPair: (() -> Unit)? = null) {
    val context = LocalContext.current
    val phones by PhoneLink.phones.collectAsState()
    val link by PhoneLink.state.collectAsState()
    var tick by remember { mutableStateOf(0) }
    val profiles = remember(tick, phones) { PhoneProfiles.profiles(context, phones) }
    val up = link as? PhoneLinkState.Connected
    AlertDialog(
        modifier = Modifier.keepClearOfWindows().astraDialogFrame(),
        onDismissRequest = onDismiss,
        containerColor = DashColors.Card,
        title = { Text("Choose profile", color = DashColors.TextPrimary) },
        text = {
            Column(Modifier.verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                if (profiles.isEmpty()) {
                    Text("No phones yet. Pair one first.", color = DashColors.Muted)
                }
                profiles.forEach { p ->
                    val connected = up != null && up.phoneName.trim().equals(p.name.trim(), ignoreCase = true)
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(DashShape.Medium)
                            .background(if (p.active) DashColors.AccentInk.copy(alpha = 0.14f) else Color.Transparent)
                            .clickable {
                                PhoneProfiles.choose(context, p.name, p.ip)
                                PhoneLink.connectNow()
                                tick++
                                onChosen()
                                onDismiss()
                            }
                            .padding(horizontal = 12.dp, vertical = 10.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Icon(
                            if (p.active) Icons.Filled.CheckCircle else Icons.Filled.PhoneAndroid, contentDescription = null,
                            tint = if (p.active) DashColors.AccentInk else DashColors.TextSecondary, modifier = Modifier.size(22.dp)
                        )
                        Spacer(Modifier.width(12.dp))
                        Column(Modifier.weight(1f)) {
                            Text(p.name, color = DashColors.TextPrimary, style = MaterialTheme.typography.bodyLarge)
                            val sub = listOfNotNull(
                                if (connected) "connected" else null,
                                if (p.linked) "Astra Link" else null,
                                p.google.takeIf { it.isNotBlank() },
                                if (p.forgotten) "pair again" else null
                            ).joinToString(" · ")
                            if (sub.isNotEmpty()) Text(sub, color = if (connected) DashColors.Good else DashColors.TextSecondary, style = MaterialTheme.typography.bodySmall)
                        }
                        // cut the link to this phone (it stays paired; tapping the row connects again)
                        if (connected) TextButton(onClick = { PhoneLink.disconnect(); tick++ }) {
                            Text("Verbreek", color = DashColors.AccentInk)
                        }
                    }
                }
            }
        },
        confirmButton = {
            TextButton(onClick = onDismiss) { Text("Close", color = DashColors.Muted) }
        },
        dismissButton = onPair?.let { pair ->
            {
                TextButton(onClick = { onDismiss(); pair() }) {
                    Icon(Icons.Filled.AddLink, contentDescription = null, tint = DashColors.AccentInk, modifier = Modifier.size(18.dp))
                    Spacer(Modifier.width(6.dp))
                    Text(stringResource(R.string.phone_pair), color = DashColors.AccentInk)
                }
            }
        }
    )
}
