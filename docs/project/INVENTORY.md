# Inventory: everything on the Astra head unit

Unit: **QF001 K706** (UIS7862A, Android 10, 768×1024 portrait, Opel Astra). State as of 2026-12-06. Every file has one place in the repo; nothing is stored twice.

How to read the **Level** column:

| Level | Meaning | How it gets on a unit |
|---|---|---|
| **QF config** | QF001 K706 firmware settings (project.zip / USB stick / `/data/QF/protect_dir`) | USB `project.zip` or `adb push` |
| **Magisk** | Magisk module in `/data/adb/modules` (systemless, replaces `/system` files) | Magisk app → Modules → install zip |
| **Boot script** | `/data/adb/service.d/*.sh`, run by Magisk as root at every boot | `adb push` + `chmod 755` |
| **LSPosed** | Xposed module: an APK that hooks code in other apps (needs LSPosed + scope) | install APK → LSPosed → enable + scope |
| **RRO** | Runtime resource overlay: recolours or relayouts another app, no code | in the Magisk module, or `pm install` + `cmd overlay enable` |
| **Patched system APK** | A stock QF/Android APK we decompiled and changed | through the Magisk module (signature check off: PMPatch3) |
| **APK** | A normal Android app | `adb install` |

**Origin** values:
- **Custom** = we made it.
- **Downloaded** = a third-party tool.
- **Stock** = it came with the unit.

---

## 1. Our own work (Custom)

| Name | Package / file | Level | What it does | In this repo |
|---|---|---|---|---|
| **Astra** (launcher + dashboard) | `com.astra.dash` v1.0.231 | APK (also installed as priv-app via the `openautodash` module) | The home screen: car dashboard, 3D car, media, maps, phone link, apps rail. Self-updates from GitHub releases. inside `02_Magisk_Modules/custom/openautodash/system/priv-app/OpenAutoDash/OpenAutoDash.apk`; source = `07_Source/Astra` (git submodule → github.com/dennyangelo/Astra, `android/astra-launcher`) |
| **Astra Link** | `com.astra.dash.companion` | APK (on the **phone**) | Phone companion: links phone ↔ unit (profiles, fuel, pairing). `CarConnect.apk` was the same file. | `01_APKs/custom/AstraLink.apk`; source `07_Source/Astra/android/astra-link` |
| **Astra Herstel** (repair app) | `com.astra.herstel` | APK (uses root) | One button that puts this whole setup back after a flash or USB `project.zip`: bar heights, overlays, the LSPosed module, settings, USB host, the cam fix. Text is Dutch on purpose. | `01_APKs/custom/AstraHerstel.apk`; source in the Astra repo `android/astra-herstel` (canonical) and the older standalone in `07_Source/astra_herstel_standalone` |
| **Astra SystemUI Motion** | `com.astra.systemui.motion` | **LSPosed** (scope: `system`, `com.android.systemui`, `com.qf.navigationbar`, `com.qf.carsettings`) | Everything live in the bars, listed below. | `03_LSPosed_Module/` (source + `build_sysui_motion.py`); APK in `01_APKs/custom/` |
| **Astra QuickController** | `com.astra.quickcontroller` | APK (accessibility service + overlay) | The always-on white floating ball that replaced Quickball:
  - drag it to a side and it snaps to the edge, or lock the position;
  - tap for an arc of buttons, which you choose and order in the app (volume via QF `VolumeManager`, brightness, home, back, recents, media, shade, screenshot, Astra);
  - reacts to music, animated at 60fps;
  - puts its own accessibility service back when Android drops it.

  Settings are in Dutch. | `01_APKs/custom/AstraQuickController.apk`; source + `build.py` in `07_Source/astra_quickcontroller/`. Herstel installs it, grants its rights and switches it on. |
| **QF Pure Red Popups & Accents** | Magisk id `qf_red_theme` | **Magisk** | Carries the theme pieces listed below. | `02_Magisk_Modules/custom/qf_red_theme/` |
| **OpenAuto Dash (priv-app)** | Magisk id `openautodash` | **Magisk** | Installs the Astra launcher as a privileged system app plus its privapp-permissions XML (needed for system-level features). | `02_Magisk_Modules/custom/openautodash/` |
| QF Framework (red) | `com.qf.framework` | Patched system APK | QF framework with red accents. | inside `qf_red_theme` (`system/priv-app/QF_Framework/`); builder `build_qf_framework_rood.py` |
| QF Canbus 3D | `com.qf.vehicle` (CarAPP V1.11) | Patched system APK | The QF car-info app with the 3D doors/seatbelts modal instead of the flat icons. | inside `qf_red_theme` (`system/priv-app/QF_Canbus/`); builder `07_Source/build_tools/build_canbus_3d_doors.py` |
| Astra 3D Modal | `com.qf.astra3d` | APK (system app via `qf_red_theme`) | 3D door/seatbelt pop-up scene (Opel Astra model) shown when a door opens. | inside `qf_red_theme` (`system/app/Astra3DModal/`); scenes in `08_3D_Scenes/` |
| SystemUI "Choose profile" | `com.android.systemui` | Patched system APK | SystemUI build with the "Choose profile" quick-settings tile. | inside `qf_red_theme` (`system/product/priv-app/SystemUIWithLegacyRecents/`); builder `build_systemui_choose_profile.py` |
| Red Android accent | `com.qf.overlay.android.red` | RRO | System accent colour → pure red. | inside `qf_red_theme` (`system/product/overlay/`) |
| OLED red Quick Settings | `com.qf.overlay.systemui.red` | RRO | Black/red quick-settings panel. | `04_Overlays_and_SystemUI/overlays/` (installed copy, newer than the one in the module) |
| Status bar layout | `com.qf.overlay.systemui.topbar` v1.1 (`_full`) | RRO | The 65px top bar layout (clock centre, voltage, WiFi/BT on the right). | same |
| 60fps animations (system) | `com.qf.overlay.animations.smooth60` | RRO | Smooth 60fps, Apple-style animation curves for the whole system. | same |
| 60fps quick settings | `com.qf.overlay.systemui.smooth60` | RRO | Smooth easing for the QS panel. | same |
| Compact bottom bar | `com.qf.overlay.navbar.compact` | RRO | Red, 30% compact QF bottom bar (54px). | same |
| CarSettings OLED red | `com.qf.overlay.carsettings.red` | RRO | Black/red QF car settings app. | same |
| CarInfo Canbus OLED red | `com.qf.overlay.canbus.red` | RRO | Black/red QF car info app. | same |
| VuGlow | `com.qf.overlay.vuglow` | RRO | Volume bar glow. (Retired by the LSPosed visualizer, still installed.) | same + source `07_Source/vuglow_app` |
| Bottom bar variants | `com.qf.navigationbar` | Patched system APK (QF config) | Earlier rebuilt QF bottom bars: `CUSTOM_V1`, `ROOD`, `SLIM_SLIDE` (the USB fix build is in `06_QF_Project_Config/USB_FIX_BOTTOMBAR/`). Not used now (the LSPosed module does it live); kept to roll back or compare. | `04_Overlays_and_SystemUI/navigationbar_variants/` |
| Bar Labels (retired) | `com.qf.barlabels` | APK | Old WiFi/BT captions under the status bar. **Replaced** by the LSPosed module; uninstalled. | `01_APKs/custom/retired/` |
| Open Headunit fork "Auto" | `com.andrerinas.headunitrevived` v4.2.0-alpha1 | APK | Our build of Open Headunit (Android Auto receiver) with changes. | `01_APKs/custom/OpenHeadunit_Fork_Auto.apk`; source `07_Source/open-headunit_fork` |
| Cam test apps | `nl.hizpo.backcamtest`, `nl.hizpo.frontcamtest` | APK | Small rear/front camera test apps used while fixing the cameras. | `01_APKs/downloaded/nl.hizpo.*.apk` |
| ADB on WiFi | `00_adb.sh` | Boot script | Developer options + ADB on, port 5555, at every boot. | `05_Boot_Scripts/service.d/` |
| RustDesk input keeper | `99_auto_adb_rustdesk.sh` | Boot script | Re-enables RustDesk's accessibility input service (Android drops it on every app install) and keeps it alive. | same |
| Safe fullscreen | `99_safe_fullscreen.sh` | Boot script | Fullscreen/immersive settings, 3D modal background permissions. Live copy from the unit (2026-12-06). | `05_Boot_Scripts/service.d/` |
| Rear camera / touch I²C fix | `98_tp_i2c_fix.sh` | Boot script | Rear camera fix: releases the Techpoint TP2850 AHD decoder from reset (GPIO 169/172/168) so the tp9950 driver can read it on i2c-0 0x44, and keeps the camera HAL able to open camera 1. Herstel checks for it. | `05_Boot_Scripts/service.d/` |
| QuickController keep-alive | `99_astra_quickcontroller.sh` | Boot script | Puts the QuickController accessibility service back (`pm install -r` drops it) and starts the ball after every boot. | `05_Boot_Scripts/service.d/` |
| QF project config | `project.config`, `DisableApps.ini`, `HideApps.ini`, `etc/*.config` | QF config | Unit profile: launcher, hidden/disabled apps, status bar 65px, bottom bar 54px. | `06_QF_Project_Config/` |
| USB bottom bar rescue | `update.zip` + `QF/` | QF config (USB update) | Flash from USB if the bottom bar is ever broken/missing. | `06_QF_Project_Config/USB_FIX_BOTTOMBAR/` |
| Backup/restore tools | `Backup-Astra.ps1`, `Restore-Astra.ps1` | PC tool | Backs up/restores the Astra app's data (settings, 3D car, maps, media). | `10_Tools/astra-backup/` |
| Unit pull / restore | `pull_from_unit.ps1`, `restore_to_unit.ps1` | PC tool | Pull: unit → repo (modules, boot scripts, config, APKs, app data, snapshot). Restore: repo → a rooted unit, in two steps. | `10_Tools/` |

**What the LSPosed module does:**
- Visualizer FX in the bottom bar, status bar and quick settings.
- Auto-hiding immersive bottom bar with the pill.
- Pixel-style edge-swipe back.
- WiFi/BT captions in the status bar, with the power/recents keys hidden.
- QS restyle and open animation.
- Fullscreen frame fix in `system_server`.

**What `qf_red_theme` carries:**
- `system.prop` / `post-fs-data.sh`: bar heights 65/54, launcher, ADB on WiFi.
- A patched `services.jar` for true fullscreen.
- `QF_Framework.apk` and `QF_Canbus.apk` (red / 3D).
- `SystemUIWithLegacyRecents.apk`.
- `Astra3DModal.apk`.
- The red/60fps/topbar RRO overlays (`system/product/overlay`, `system/vendor/overlay`).

## 2. Downloaded tools and mods

| Name | Package / id | Version | Level | Where it is from | What it does here |
|---|---|---|---|---|---|
| **Magisk** | `com.topjohnwu.magisk` | 27.0 | Root (boot image) + app | github.com/topjohnwu/Magisk | Root. Everything below in Magisk/LSPosed/boot scripts depends on it. |
| **Zygisk – LSPosed** | Magisk `zygisk_lsposed` + `org.lsposed.manager` | v1.9.2 (7024) | Magisk | github.com/LSPosed/LSPosed (releases) | Xposed framework: runs our SystemUI Motion module. Needs Zygisk on in Magisk. |
| **PMPatch3** | Magisk `com_v7878_pmpatch_3` | v1.2.0 | Magisk (Zygisk) | github.com/vova7878/PMPatch (v7878) | Turns off APK signature verification, so our patched QF/system APKs install over the originals. |
| **ViPER4Android RE** | Magisk `ViPER4Android-RE` + `com.llsl.viper4android` | v2.1.1 | Magisk + APK | github.com/AndroidAudioMods/ViPER4Android | Audio DSP / EQ. |
| **Audio Modification Library** | Magisk `aml` | v5.1 | Magisk | github.com/Zackptg5/Audio-Modification-Library | Lets several audio mods (ViPER) coexist. |
| Systemless Hosts | Magisk `hosts` | 1.0 | Magisk | built into Magisk | Systemless `/etc/hosts` (ad-block hosts). |
| substratum lite + helper | `projekt.substratum.lite` + Magisk `projekt.substratum.lite.helper` | 0.5.27 | APK + Magisk | Play Store (substratum lite) | Overlay manager, used early for theming tests. Optional. |
| GravityBox [Q] | `com.ceco.q.gravitybox` | – | LSPosed (**disabled**) | LSPosed repo / github.com/GravityBox | System tweaks; disabled, our module replaced it. |
| App Settings | `ru.bluecat.android.xposed.mods.appsettings` | – | LSPosed (enabled, scope `system`) | LSPosed repo ("AppSettings Reborn") | Per-app overrides (DPI / fullscreen / orientation). |
| Quickball (retired) | `io.github.chayanforyou.quickball` | 6.1.0 | APK (accessibility service) | github.com/chayanforyou/QuickBall | Old floating button. **Replaced by Astra QuickController** on 2026-12-06 and uninstalled; Herstel removes it. APK kept in `01_APKs/downloaded/retired/`. |
| RustDesk | `com.carriez.flutter_hbb` | – | APK (+ our boot script) | github.com/rustdesk/rustdesk | Remote control of the unit from the PC. Credentials are in `private/`. |
| Open Headunit / Headunit Revived | `com.andrerinas.headunitrevived` | – | APK | github.com/andreknieriem/headunit-revived (Play Store) | Android Auto receiver (our fork build is in section 1). |
| WiFi Helper for Headunit Revived | `.apks` bundle | 1.9.4 | APK (phone) | apkcube | Phone-side helper for wireless Android Auto. |
| SystemUI Tuner | `com.zacharee1.systemuituner` | – | APK | Play Store | Settings tweaks UI (icon blacklist, immersive). |
| MacroDroid | `com.arlosoft.macrodroid` | – | APK | Play Store | Automations. |
| LocalSend | `org.localsend.localsend_app` | – | APK | github.com/localsend/localsend | File transfer PC ↔ unit. |
| Rboard Theme Manager + Patcher | `de.dertyp7214.rboardthememanager`, `.rboardpatcher` | – | APK | github.com/DerTyp7214 | Gboard theming. |
| Term One Plus | `com.termoneplus` | – | APK | F-Droid | Terminal on the unit. |
| Fake Device Test | `mark.fakedevicetest2` | 6.0 | APK | Play Store | Device/DRM check. |
| GPS Test | `com.chartcross.gpstest` | – | APK | Play Store | GPS diagnostics. |
| Android Eggs | `com.dede.android_eggs` | – | APK | github.com/hushenghao/AndroidEasterEggs | Easter eggs (fun). |
| `com.radiorubka.wdsp` | – | – | APK | Play Store | Radio/DSP app (fill in). |
| OpenAuto Dash (legacy) | `com.openauto.dash` | 1.0.992 | APK | Dashwheel (before the Astra rename) | Old pre-Astra launcher. Probably removable. |
| Apps | YouTube, YouTube Music, Spotify, Waze, Google Maps, AutoNavi (`com.autonavi.amapauto`), Gboard, Chrome, Play Store | – | APK | Play Store | Normal apps: reinstall from the Play Store. |

## 3. Stock QF pieces kept for reference (Stock)

| What | Where | Why it is kept |
|---|---|---|
| Original QF APKs pulled from the unit. **Careful:** `com.qf.framework.apk` there is byte-identical to our red build, so it was pulled after patching; take a fresh stock pull before rebuilding. (`SystemUI.apk`, `SystemUIWithLegacyRecents.apk`, `QF_Framework.apk`, `QF_Canbus.apk`, `QF_CarSettings.apk`, `Settings.apk`, `framework-res.apk`, `services.jar`, `com.qf.theme.apk`, props) | `06_QF_Project_Config/stock_firmware_pulls/` | Base for every patch; needed again to rebuild on a new firmware. |
| Stock QF launchers (Horizon, HorizonBreathe, HorizonWind) | `06_QF_Project_Config/stock_launchers/` | Fallback launcher. |
| Stock QF bottom bar `QF_NavigationBar_GongBanVS.apk` | `06_QF_Project_Config/project_files/preloadapp/` | The original the module hooks. |
| Preloads (TXZ voice, Torque, TPMS, HERE WeGo, `com.fvsm.camera`) | on the unit's `/system/preloadapp` | Come with the firmware. |

## 4. Not in git (`private/`, ignored)

| File | What |
|---|---|
| `private/astra-release.keystore` + `GITHUB_SECRETS.txt` | Release signing key of Astra / Astra Link / Herstel (CI secrets). **Lose this and updates over the installed apps stop working.** Keep a second copy offline. |
| `private/vuglow.keystore`, `private/open-headunit_keystore.jkc` | Signing keys of VuGlow and the Open Headunit fork. |
| `private/RUSTDESK_ACCESS.md`, `rustdesk_creds.py` | RustDesk ID/password notes. |
| `private/app_data/com.carriez.flutter_hbb.tgz` | RustDesk's app data (its ID and login), put back by `restore_to_unit.ps1`. |
