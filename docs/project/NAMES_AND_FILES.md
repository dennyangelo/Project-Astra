# Names and files — what the user means, and which file to edit

**For every AI (and person) working on this project.** When the user names a part ("the bottom bar",
"quick settings", "the bubble"…), look it up here. It tells you which part it is, which process it runs
in, and **the one canonical file to edit**. Edit that file and no other. Then update the mirrors in the
same step (see `OrchestratorAIs.md` §4a2) and claim on the board first.

Short names for the roots:

> **2026-12-06: everything moved into `PA`.** `AM` is now `PA\07_Source\Astra` and the theme
> chain (`custom_bars_only`, `Nodig_Voor_Deuren_Modal`, `preloadapp`, `Template`, `Modals`,
> `screenshots`) is now `PA\07_Source\...` and `PA\09_Design\screenshots\headunit_live`. The old
> `DL\Dashwheel Fork\Astra-main` no longer exists and nothing is built in `Downloads` any more.
> Where every layer runs and what to restart is in `LAGEN.md`.

- **DL** = `C:\Users\denny\Downloads\project--gongban_sp--7862--APP.20250506.194849` - since
  2026-12-06 only an archive: the upstream, the API-29 image zip, old APKs and screenshots.
- **AM** = `PA\07_Source\Astra`; the Astra repo, the copy that gets pushed - push only with the
  user's OK.
- **PA** = `C:\Users\denny\Documents\Project Astra`
- **MOD** = `PA\07_Source\custom_bars_only\astra_sysui_motion\src\com\astra\systemui\motion\`, the LSPosed module.
  - Mirror: `PA\03_LSPosed_Module\astra_sysui_motion\src\com\astra\systemui\motion\`
- **AST** = `AM\android\astra-launcher\src\main\`, the Astra app.
  - Mirror: `PA\07_Source\Astra\android\astra-launcher\src\main\`
- **AL** = `AM\android\astra-link\src\main`, AstraLink, the phone companion app (§4).
  - Mirror: `PA\07_Source\Astra\android\astra-link\src\main`
- **QC** = `PA\07_Source\astra_quickcontroller\`, the QuickController (no mirror).

Screen layout of the unit (768×1024, portrait):

```
┌──────────────────────────────┐  ← "top bar" / "status bar" / "bovenste balk"
│ 12.2V  🔇   06:55   BT  WiFi │     (com.android.systemui)
├──────────────────────────────┤
│                              │  ← swipe down from here = "quick settings" /
│   Astra dashboard / apps     │     "snelle instellingen" / "QS" / "shade"
│                         (●)  │  ← "the bubble" / "ball" / "QuickController"
│                              │
├──────────────────────────────┤
│ ⌂  🔉 ▮▮▮▮▮▯▯▯ 🔊   ⧉        │  ← "bottom bar" / "nav bar" / "onderste balk"
└──────────────────────────────┘     (com.qf.navigationbar)
```

---

## 1. System bars and their effects (LSPosed module "Astra SystemUI Motion")

Applies to all of section 1:
- **Build:** `cd PA\07_Source\build_tools; python build_sysui_motion.py` (the copy in
  `03_LSPosed_Module` cannot run alone: it imports `build_qf_framework_rood` from here)
  - `JAVA_HOME = PA\07_Source\custom_bars_only\_tools\jdk-17.0.21.1+2`
  - `JAVA_TOOL_OPTIONS="-Xmx200m -XX:+UseSerialGC"`
- **Output:** `PA\07_Source\custom_bars_only\AstraSystemUIMotion.apk`
- **Mirror the APK to:**
  - `PA\01_APKs\custom\AstraSystemUIMotion.apk`
  - `AM\android\astra-herstel\src\main\assets\AstraSystemUIMotion.apk`
- **Deploy:** `adb install -r AstraSystemUIMotion.apk`, then restart the process the change lives in:
  - bottom bar: `killall com.qf.navigationbar`;
  - top bar / QS: SystemUI restart or reboot;
  - system_server parts: reboot (ask the user first).
- **Settings keys:** `Settings.Global astra_*`, all read in `MOD\FxSettings.java`.
- **Dispatcher:** `MOD\SystemUIMotionHook.java` decides which process gets which hook.

### "Bottom bar", "nav bar", "onderste balk", "navigatiebalk"
The bar at the bottom, with the home key, volume, visualizer and recents key.
- **Process:** `com.qf.navigationbar`. This is QF's own app, not SystemUI. Its APK is QF's; we never patch it, we only hook it.

| What the user says | File(s) |
|---|---|
| bar hiding / showing, auto-hide, the slide animation, "the app moves with the bar" | `MOD\NavBarFx.java` (show/hide, timing, `slideWith`, `showWithFreeze`) + `MOD\AppFreeze.java` (the frozen-app picture parts) + `MOD\SfMove.java` (compositor moves) |
| black strip / safe area under the bar (rejected by the user, off) | `MOD\SafeStrip.java` |
| app size while the bar floats (full 1024 px, insets) | `MOD\SystemServerFx.java` (runs in **system_server**, needs a reboot) |
| "visualizer" / "equalizer bars" / LED bars in the bottom bar | `MOD\VisRenderer.java` (the looks and **all visualizer colours**), `MOD\VisDrawable.java` (frame pacing), `MOD\LedBatch.java` (LED look, LED colours), `MOD\SpectrumEngine.java` (the audio analysis) |
| the recents key (square) at the right | `MOD\RecentsKey.java` |
| bar key touch/press animation | `MOD\SystemUIMotionHook.java` → `hookNavBarButtons` |
| bar height (54 px) | QF config: `PA\06_QF_Project_Config\unit_data_QF_project_etc` (not the module) |

### "Top bar", "status bar", "bovenste balk", "statusbalk"
The strip at the top, with the clock in the centre, the voltage, and WiFi/BT on the right.
- **Process:** `com.android.systemui`

| What | File(s) |
|---|---|
| layout (65 px, clock in the centre, icon placement) | RRO `com.qf.overlay.systemui.topbar` in `PA\04_Overlays_and_SystemUI\overlays`, carried by Magisk `PA\02_Magisk_Modules\custom\qf_red_theme` |
| WiFi/BT text labels in the top bar | `MOD\SystemUIMotionHook.java` → `hookStatusBarLabels` |
| the thin visualizer strip in the top bar | `MOD\ShadeFx.java` (+ `VisRenderer.java` for its colours) |
| old app `com.qf.barlabels` | **Retired** per `INVENTORY.md`, but **still installed and enabled as an accessibility service on the unit** (seen 2026-12-06). Source: `PA\07_Source\custom_bars_only\bar_labels`. Since 2026-12-06 it only draws the **airco temperatures** beside the clock when the Astra module is installed (`Labels.astraRadios`): Wi-Fi/BT belong to the module alone, and its `BluetoothRune` no longer touches `icon_blacklist`. Ask the user before removing it. |

### "Quick settings", "snelle instellingen", "QS", "shade", "pull-down menu", "swipe down"
The panel that comes down from the top bar, with WiFi, BT, brightness, volume, the tiles and the music.
- **Process:** `com.android.systemui`

| What | File(s) |
|---|---|
| look of the panel: black cards, red rim light, sliders, the music card | `MOD\QsFx.java` |
| WiFi / BT buttons, tile icons and toggles inside QS | `MOD\QsWidgets.java` |
| QS tile colours, "Choose profile" behaviour | `MOD\SystemUIMotionHook.java` → `hookQsTileColorAndProfile` / `hookQuickSettingsMotion` |
| open/close motion of the shade, visualizer strip in QS | `MOD\ShadeFx.java` |
| the "Choose profile" tile itself (patched SystemUI APK) | builder `build_systemui_choose_profile.py` → Magisk `qf_red_theme` (`system/product/priv-app/SystemUIWithLegacyRecents/`) |
| **the gear ⚙ in QS → which settings app opens** | `MOD\SettingsRedirect.java` (system_server; sends Android's settings home to Astra's Settings app; `astra_settings_redirect=0` turns it off; needs a reboot) |

### "Back swipe", "edge swipe", "swipe from the side"
- **File:** `MOD\EdgeBackFx.java`
- **Process:** SystemUI

### The red colour everywhere
- Astra red is **`#FF1A12`** (ARGB `0xFFFF1A12`). Don't use `0xFFFF1744`, `0xFFFF5277`, or pink-white highlights like `0xFFFFE6DC`: the user rejected those as pink.
- Module colours live in `VisRenderer.java`, `LedBatch.java`, `QsFx.java`, `QsWidgets.java`, `EdgeBackFx.java` and `SystemUIMotionHook.java`.
- The system accent (Android dialogs, switches) comes from RRO `com.qf.overlay.android.red` in `qf_red_theme`.

---

## 2. "The bubble", "the ball", "QuickController", "QC"
The floating red ball with the arc of buttons.
- **Package:** `com.astra.quickcontroller`
- **Source:** `QC\src\com\astra\quickcontroller\`
  - `BallService.java`: the ball, its menu, its colours, idle sleep.
  - `SettingsActivity.java`: the QC settings screen.
  - `QcAccessibility.java`: global actions.
- **Build:** `cd QC; python build.py` → `PA\01_APKs\custom\AstraQuickController.apk`
- **Mirror:** `AM\android\astra-herstel\src\main\assets\AstraQuickController.apk`
- **Deploy:** `adb install -r`

---

## 3. "Astra", "the dashboard", "home screen", "the launcher", "Dashwheel"
- **Package:** `com.astra.dash` (Kotlin/Compose)
- **Source:** `AST\java\com\openauto\dash\`
- **Build:** in `AM`, run `.\gradlew.bat :app:assembleGithubDebug` → `AM\android\astra-launcher\build\outputs\apk\github\debug\app-github-debug.apk`
- **Deploy:**
  1. `adb push` it to `/data/local/tmp/`
  2. `pm install -r` it on the unit. Plain `adb install` over Wi-Fi corrupted it once.
- **Prefs:** `/data/data/com.astra.dash/shared_prefs/`. Change them with `am force-stop`, then the edit, then start Astra again.
- **Never push AM** without the user's OK: a push is a public release.

| What the user says | File(s) |
|---|---|
| **"Settings app", "all settings", the red ⚙ "Settings" icon** | `AST\java\com\openauto\dash\AllSettingsActivity.kt` (groups, rows, explanations, animations); icon `AST\res\mipmap-anydpi-v26\ic_settings_app.xml` + `AST\res\drawable\ic_settings_app_*.xml`; animations `AST\res\anim\settings_app_*.xml`; theme `Theme.OpenAutoDash.SettingsApp` in `AST\res\values\themes.xml`; manifest entry in `AST\AndroidManifest.xml` |
| Astra's own settings pages (the overlay inside the dashboard) | `SettingsScreen.kt` (tabs `SettingsTab`, panes), `SettingsOverview.kt`, `SettingsSheet.kt`; the "Unit bar" pane `UnitBarFx.kt`; alert switches `AlertStyleDialog.kt` |
| the dashboard theme (red automotive vs Glyph) | `DashTheme.kt` (`DashColors`), `AstraBrandConfig.kt`; pref `dashboard_theme.xml` key `mode` (`AUTO` = red) |
| **"the map", "kaart"** (on the home screen) | `MapLibrePanel.kt` (map, search, route, car puck); **red map look** `AstraMapLook.kt`; car marker `AST\res\drawable\map_car.xml`; destination pin `AST\res\drawable\map_destination.xml`; route line colours `AST\res\values\colors_map_route.xml`; map servers `MapServers.kt` |
| home grid / tiles / pages / templates | `DashboardGrid.kt`, `DashTemplates.kt`, `AutomotiveDashboard.kt` |
| splash / start animation | `StartSplash.kt` |
| the side rail and top bar *inside Astra* (not the system top bar!) | `TopBar.kt`, `BarItems.kt` |
| "⋮" three dots menu in Astra | `TopBar.kt` / `AutomotiveDashboard.kt` (`onSystem`) |
| app drawer, folders | `AppLauncher.kt`, `AppFolders.kt`; pref `app_drawer.xml` key `folders` |
| **3D car tile** on the home screen | `Car3DStatusTile.kt`, `Car3D.kt`; scene `AST\assets\astra3d\index.html` |
| **door / seat belt pop-ups ("modals")** | `RomPopups.kt`, `BeltAlertOverlay.kt`, `Modal3DHost`, `AST\assets\astra3d\modal.js`; car data `CarBox.kt`, `CarBoxData.kt`; pref `rom_popups.xml` |
| **"flitsers", "Flitsmeister", "Waze meldingen", speed cameras, police/hazard reports** (card + voice + map markers) | `TrafficReports.kt` (`TrafficReports` = the reports, the glowing card, the voice; `TrafficMap` = the markers on the map); fixed OSM cameras `SpeedCameras.kt` + `SpeedCameraStore.kt`; text recognition shared with the phone `AM\android\protocol-link\src\main\kotlin\com\openauto\dash\link\TrafficText.kt`; voice switch `SpokenEvent.TRAFFIC` in `SpokenEvents.kt`; Settings group "Cameras & voice" in `AllSettingsActivity.kt` (`RoadVoicePane`) |
| **the voice** (text-to-speech: preset, which voice) | `CarVoice.kt` (`VoicePreset`, `setPreset`, `setVoice`); prefs `car_voice.xml` |
| the phone as remote (volume, play/pause, home): the unit side | `UnitRemote.kt` (handles `UnitControl`, answers `UnitStatus`) |
| media tile | `MediaTile.kt`, `CarMediaController.kt`, `HeadUnitMedia.kt` |
| phone link | `PhoneLink.kt`, `PhoneLinkUi.kt` |

---

## 4. "AstraLink", "the phone app", "the companion" — the phone side

The phone app that feeds the car: messages, calls, agenda, GPS, media, keyboard/touchpad, car looks.
- **Package:** `com.openauto.dash.companion`, `applicationId` `com.astra.dash.companion`
  (Kotlin/Compose, `minSdk 29`, `targetSdk 36`).
- **Source (edit here):** `AL\java\com\openauto\dash\companion\`; resources in `AL\res\`.
- **Mirror, same step:** `PA\07_Source\Astra\android\astra-link\src\main`.
- **Build:** in `AM`: `.\gradlew.bat :companion:assembleGithubDebug`
  (`:companion` = `android\astra-link`) →
  `AM\android\astra-link\build\outputs\apk\github\debug\companion-github-debug.apk`.
  Compile only: `.\gradlew.bat :companion:compileGithubDebugKotlin`.
- **Deploy:** `adb install -r` on the phone, or the app installs the GitHub release itself
  (`CompanionUpdate.kt`).
- **Text:** English in `AL\res\values\strings.xml`, Dutch in `AL\res\values-nl\strings.xml`
  (plus 10 more locales: `values-de/-es/-fr/-hu/-it/-lt/-pl/-pt/-ru/-tr`). A new string goes
  into English **and** Dutch at least. The split files: `strings_nav.xml`, `strings_photo.xml`,
  `strings_recorder.xml`, `strings_road.xml`.
- **Prefs:** `/data/data/com.astra.dash.companion/shared_prefs/`. `allowBackup="false"`, so the
  pairing secret never leaves the phone.
- **Assets:** the on-phone models `AL\assets\road_lanes.tflite` (lane masks),
  `vehicle_outline.tflite`, `sign_faces.tflite` (+ `road_lanes.LICENSE.txt`).
- The **unit** side of the same link is the launcher (`AST`, §3); the shared wire protocol is
  `AM\android\protocol-link` (module `:link`) and `AM\android\protocol-unit` (`:unitproto`).

### 4.1 The link, the service, the notification, the tile

| What the user says | File(s) |
|---|---|
| "the link", connecting, "paired with the car", the QR pairing secret | `LinkServer.kt` (TCP server on the phone's hotspot address; `LinkState` = `Off` / `Waiting` / `Unavailable` / `Connected`) |
| **"the notification", "de melding", the card in the shade** | `LinkService.kt` (foreground service + the card). Its looks: `AL\res\layout\notification_link.xml` (collapsed row), `AL\res\layout\notification_link_expanded.xml` (expanded card), `AL\res\drawable\bg_link_card.xml`, `bg_link_action.xml`, `bg_link_action_ghost.xml`, `bg_link_chip.xml`, `ic_notif_car.xml`; status-bar icon `AL\res\drawable\ic_stat_link.xml`; channel **`link_status`** |
| **"remote", "afstandsbediening", volume up/down from the phone** (like a cast remote) | buttons in the card: `LinkService.kt` (`ACTION_CONTROL`) + `AL\res\layout\notification_link_expanded.xml` (`link_remote`), icons `AL\res\drawable\ic_rc_*.xml`; in the app `RemoteCard.kt`; state `UnitRemoteControl.kt`; messages `UnitControl` / `UnitStatus` in `AM\android\protocol-link\...\LinkMessages.kt` |
| Flitsmeister / Waze reports **sent from the phone** | `TrafficRelay.kt` (from their notifications in `PhoneNotificationListener.kt`, and their pop-ups in `WazeAccessibilityService.kt`); message `TrafficReport` |
| "Stop sharing" / "Stop met delen", sharing on/off | `LinkService.kt` (`ACTION_STOP` → `PairedUnits.setEnabled(context, false)`, then `stopSelf`); the same switch in `MainActivity.kt` reads `PairedUnits.isEnabled` |
| **quick settings tile, "next to Wi-Fi"** | `AstraLinkTile.kt` (state and label from the `link_*` strings); declared in `AL\AndroidManifest.xml` |
| which units are allowed (the pairing) | `PairedUnits.kt` (`add`, `isEnabled`, `setEnabled`) |
| "start in the car" — start when the car's Bluetooth connects | `CarBluetooth.kt` (`CarBluetoothReceiver`) |
| the phone's own hotspot, switching it on | `HotspotOn.kt` (`HotspotRules`), `HotspotGate.kt` (only accepts the link over the hotspot) |
| listening again after a reboot or an update | `BootReceiver.kt` |
| which edition (GitHub / Play), self-update | `Edition.kt`, `CompanionUpdate.kt` |
| dashboard codes from the launcher ("DW1:…") | `DashCodes.kt` |
| link/dashboard preferences kept for the car | `CarSyncPrefs.kt` |

### 4.2 The phone app's screens

| What | File(s) |
|---|---|
| the app itself, "the switch", every screen | `MainActivity.kt` (one large file: the link toggle, the cards below) |
| the phone app's colours / theme | `CompanionTheme.kt` (`CompanionColors`, `Theme.Companion`) |
| pairing: scan the car's code | `RegistrationCard.kt` |
| "the car from a photo" screen | `CarFromPhotos.kt`, `CarPhotoBitmaps.kt` |
| "the car from a 3D model" screen | `CarFromModel.kt` |
| the "ask for photos" card | `PhotoAskCard.kt` |
| the "Rescue" card (locked out of the car's screen) | `RescueCard.kt`, `CarRescue.kt` |
| "Road watch" screens | `RoadWatchCard.kt`, `RoadWatchActivity.kt` (§4.5) |
| "the phone as a touchpad" | `TouchpadScreen.kt`, `CarTouchpad.kt` |
| "the phone as the car's keyboard" | `CarKeyboard.kt` |

### 4.3 What the car gets from the phone

| What | File(s) |
|---|---|
| calls on the car's screen, answer / decline / hang up | `PhoneCalls.kt`, `CallNotification.kt`, `CallActionRoles.kt` |
| media (title, artist, controls) | `PhoneMedia.kt` |
| the phone's notifications on the car | `PhoneNotificationListener.kt` |
| Quick dial, Agenda (starred contacts, calendar) | `PhoneLists.kt` |
| the phone's GPS for the car | `PhoneGpsShare.kt`; how the phone turns (Road watch) `PhoneHeading.kt` |
| the phone's battery in the car's bar | `PhoneBatteryWatch.kt` |
| OBD through the phone (ELM327 over Bluetooth) | `ObdRelay.kt` |
| "On my way" — the car asks for a text to a contact | `TextSender.kt` |
| "Send to car" from any app's share sheet | `SendToCarActivity.kt`; the shared place `SharedPlaces.kt` |
| Waze text mirrored to the car's Waze | `WazeAccessibilityService.kt` (needs the accessibility service on) |
| the parking timer's reminder | `ParkingReminder.kt` (`ParkingReminderReceiver`) |

### 4.4 The car's own data, kept on the phone

| What | File(s) |
|---|---|
| what the car wants the driver to know (service, faults, weak battery, DPF) | `CarNewsStore.kt` |
| the car's log, for a bug report (also `Download/Dashwheel`) | `CarLogStore.kt` |
| where the car was last seen / the saved spot | `CarSpot.kt` |
| drives and their eco score | `DriveJournal.kt`, `DriveViews.kt` |
| refuels (litres, price, mileage) | `FuelJournal.kt` |

### 4.5 "Road watch" — the phone behind the windscreen

| What | File(s) |
|---|---|
| the watch itself (camera, analysis) | `RoadWatch.kt` |
| its screen | `RoadWatchActivity.kt` |
| the card that starts it | `RoadWatchCard.kt` |
| the detector (lane model) | `RoadDetector.kt`; lane masks for the HUD `RoadMasks.kt`; vehicle outlines `VehicleOutlines.kt` |
| the drawn road / 3D scene on the unit | `RoadDrawn.kt`, `DrawnScene.kt`; buildings it drives past `BuildingLooks.kt` |
| the map under the drawn road (OpenFreeMap tiles) | `RoadTiles.kt` |
| the round red signs it reads | `SignReader.kt`, `SignClassifier.kt` |
| what this phone's cameras can do (for the driver's computer) | `CameraReport.kt` |
| the recorder and its kept clips | `RoadRecorder.kt`, `ClipRing.kt`, `ClipServer.kt` (fetch over Tailscale) |

### 4.6 Car looks (the driver's own car, drawn on the unit)

| What | File(s) |
|---|---|
| a picture of the car built from photos | `CarFromPhotos.kt`, `CarPhotoBitmaps.kt` |
| a car pack from a 3D model | `CarFromModel.kt` |
| sending a look to the car | `CarLookSender.kt` |
| the look the 3D road gives buildings (kept on the phone) | `BuildingLooks.kt` |

---

## 5. Other parts

| Name | What | Where |
|---|---|---|
| "Herstel" | repair/reinstall app `com.astra.herstel` | `AM\android\astra-herstel` |
| "AstraLink", "the phone app", "de companion" | phone companion app — every file is in §4 | `AL` = `AM\android\astra-link\src\main`; mirror `PA\07_Source\Astra\android\astra-link\src\main` |
| "MyCar", "car app", QF car info | `com.qf.vehicle` (patched QF Canbus with the 3D modal) | builder `PA\07_Source\build_tools\build_canbus_3d_doors.py` → Magisk `qf_red_theme` |
| "the old 3D modal app" | `com.qf.astra3d` | `qf_red_theme` (`system/app/Astra3DModal/`), scenes in `PA\08_3D_Scenes` |
| QF framework (red popups, volume dialog) | `com.qf.framework` | builder `build_qf_framework_rood.py` → `qf_red_theme` |
| Chinese voice control | `com.txznet.*` (TXZ) | not ours; switched on/off in the Settings app ("Head unit & root") |
| boot scripts | `/data/adb/service.d/` | `PA\05_Boot_Scripts\service.d\*.sh` |
| Magisk modules | `/data/adb/modules/` | `PA\02_Magisk_Modules\custom\` |
| everything on a new unit | restore | `PA\10_Tools\restore_to_unit.ps1`, see `PA\README.md` |

**Rule:** if the part you are asked to change is not in this file, find it first, add it here, and only
then edit it.

---

## 6. Every file in the repository, and where to look

The repo is **2104 tracked files**. Listing each one by hand would be stale the day after: the
sections above say **which** file to edit for a part; this one says where the rest lives and how to
list it.

**Gradle modules** (`AM\settings.gradle.kts`): `:app` = `android\astra-launcher` (§3),
`:companion` = `android\astra-link` (§4), `:link` = `android\protocol-link` and
`:unitproto` = `android\protocol-unit` (the wire protocol both sides share), `:display` =
`android\astra-display` (the Raspberry Pi second screen), `:fakeunit` = `android\emulator-unit`
(`com.syu.ms`, the emulator stand-in only), `:herstel` = `android\astra-herstel` (§5),
`:baselineprofile`, `:roadreplay` = `tools\roadwatch-replay`.

| Area | Files | What is in it |
|---|---|---|
| `AM\android\astra-launcher` | 1558 | the launcher (§3); most of it is `res\` (translations, drawables) and `assets\astra3d` |
| `AM\android\astra-link` | 165 | AstraLink (§4): 62 Kotlin files, `res\` in 11 locales, 3 `.tflite` models |
| `AM\android\protocol-link` | 75 | the shared protocol and data classes (`LinkMessages.kt`, `PairingOffer.kt`, …) |
| `AM\android\astra-display` | 46 | the second screen on a Pi: display server, tile cache, GStreamer pipeline (`tools\pi`) |
| `AM\android\protocol-unit` | 16 | the unit-side protocol helpers |
| `AM\android\astra-herstel` | 10 | Astra Herstel (§5) plus the two APKs in its `assets\` |
| `AM\android\emulator-unit` | 7 | `:fakeunit` (`com.syu.ms`), emulator only |
| `AM\android\baselineprofile` | 3 | the launcher's baseline profile |
| `AM\headunit` | 77 | unit-side material: `config`, `logos`, `overlays`, `tweaks` |
| `AM\tools` | 72 | `carwatch`, `emulator`, `fakeunit`, `marketing`, `mycar`, `pi`, `roadwatch-replay`, `volume-overlay` |
| `AM\docs` | 52 | design and review notes (`agents\`, `play\`, `road-watch.md`, `unit-platforms.md`, …) |
| `AM\.github` | 10 | CI: lint + tests + release (`.github\workflows\build.yml`) |
| `AM` root + `AM\gradle` | 13 | `README.md`, `CONTRIBUTING.md`, `LICENSE`, `build.gradle.kts`, `settings.gradle.kts`, `gradle.properties`, `gradlew(.bat)`, `.gitignore`, `.gitattributes` + the wrapper |

**To list a part's files** (run in `AM`):
- everything: `git ls-files`
- one area: `git ls-files android/astra-link`
- the Kotlin only: `git ls-files "*.kt"`
- what still has to be mirrored or committed: `git status --short`
