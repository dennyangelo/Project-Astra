# Lagen: wat draait waar, en welk mapje is de baas

Dit bestand antwoordt op twee vragen: **van welke laag is dit?** en **waar hoort het?**
- `NAMES_AND_FILES.md` zegt welk bestand je moet aanraken (en welk bestand als enige).
- `INVENTORY.md` zegt wat elk bestand is en op welk niveau het geinstalleerd wordt.
- Dit bestand zegt **waar het draait**, **welke laag eronder ligt** en **wat je moet herstarten**.

Stand: 2026-12-06, na de verhuizing van de checkout naar `07_Source\Astra`.

## Vier plekken

| Plek | Wat daar leeft |
|---|---|
| **De unit** (QF001 K706, UIS7862A, Android 10, 768x1024) | QF-config, Magisk, LSPosed + onze module, Astra, Astra Herstel, QuickController, de 3D-modal, de bootscripts, de RRO's |
| **De telefoon** | alleen **AstraLink** (`com.astra.dash.companion`) - plus de WiFi-helper voor Android Auto als je die gebruikt |
| **Deze PC** | de repo `PA`, de builds (Gradle/JDK 17, de python-builders, `adb`), de emulator |
| **De emulator** (deze PC) | de unit als AVD: `07_Source\Astra\tools\emulator\unit.ps1` (API 29, 768x1024, 160 dpi, met nep-firmware) |

## De stapel, van onder naar boven

```
QF-firmware (stock)        /data/QF/protect_dir/project/etc/*.config      -> 06_QF_Project_Config
        |
Magisk 27 (root) + Zygisk  /data/adb/modules                              -> 02_Magisk_Modules
  qf_red_theme             systeem-APK's + RRO's + services.jar + fonts
  openautodash             Astra als priv-app
  PMPatch3, LSPosed, ViPER, AML, hosts   (van derden, alleen bewaard)
        |
Bootscripts                /data/adb/service.d/*.sh                       -> 05_Boot_Scripts
        |
RRO-overlays               /system/product|vendor/overlay                  -> 04_Overlays_and_SystemUI
        |
LSPosed-module             hooks in  com.android.systemui  /  system_server
(Astra SystemUI Motion)              com.qf.navigationbar / com.qf.carsettings  -> 03_LSPosed_Module
        |
Apps op de unit            Astra (launcher)  com.astra.dash
                           Astra Herstel      com.astra.herstel
                           QuickController    com.astra.quickcontroller
                           Astra 3D Modal     com.qf.astra3d
        |
De telefoon                AstraLink          com.astra.dash.companion
                           praat over TCP met de launcher (:link / :unitproto)
```

De onderste lagen bepalen of de bovenste kunnen werken: zonder Magisk geen LSPosed, zonder
LSPosed geen bars-motion, zonder `qf_red_theme` geen rode systeem-APK's. Daarom staat de
herinstallatievolgorde in `README.md` ook zo.


## Laag voor laag

| Laag | Draait in | Package / id | Bron in `PA` | Bouwen | Resultaat |
|---|---|---|---|---|---|
| QF-projectconfig | de unit, QF-firmware | `project.config`, `etc/*.config` | `06_QF_Project_Config/` | niet: dit is data | USB-stick of `adb push`; barhoogtes 65/54 px, verborgen en uitgeschakelde apps |
| Magisk-module **qf_red_theme** | de unit, Magisk | id `qf_red_theme` | `02_Magisk_Modules/custom/qf_red_theme/` | de APK's erin komen uit `07_Source/build_tools` | gepatchte `QF_Framework`, `QF_Canbus` (3D), `SystemUIWithLegacyRecents`, `Astra3DModal`, rode RRO's, `services.jar`, fonts |
| Magisk-module **openautodash** | de unit, Magisk | id `openautodash` | `02_Magisk_Modules/custom/openautodash/` | APK komt uit de Astra-repo | Astra als priv-app + `privapp-permissions` |
| RRO-overlays | de unit, los of in de module | `com.qf.overlay.systemui.red`, `.topbar._full`, `.animations.smooth60`, `.navbar.compact`, `.carsettings.red`, `.canbus.red`, `.android.red` | `04_Overlays_and_SystemUI/overlays/` | `07_Source/build_tools/build_*.py` | zwart/rood QS, 65px-topbar, 60fps-animaties, compacte onderbalk |
| Bootscripts | de unit, bij elke boot | `00_adb.sh`, `96_bt_watchdog.sh`, `98_tp_i2c_fix.sh`, `99_astra_quickcontroller.sh`, `99_auto_adb_rustdesk.sh`, `99_safe_fullscreen.sh` | `05_Boot_Scripts/service.d/` | niet | adb op WiFi, camera-fix, QC terugzetten, RustDesk-input, fullscreen |
| **LSPosed-module** Astra SystemUI Motion | de unit, in `com.android.systemui`, `system_server`, `com.qf.navigationbar`, `com.qf.carsettings` | `com.astra.systemui.motion` | `07_Source/custom_bars_only/astra_sysui_motion/src/` (canoniek) + `03_LSPosed_Module/astra_sysui_motion/src/` (spiegel) | `07_Source/build_tools/build_sysui_motion.py` (de uitvoerbare; de kopie in `03_LSPosed_Module` mist zijn `build_qf_framework_rood`-import) | visualizer, auto-hide balk, edge-back, QS-restyle, WiFi/BT-labels, fullscreen-frames |
| **Astra** - de auto-app: dashboard/thuisscherm **op de unit** | de unit | `com.astra.dash` | `07_Source/Astra/android/astra-launcher` (Gradle `:app`) | `07_Source\Astra\build_launcher.ps1` of `gradlew :app:assembleGithubDebug` | `app-github-debug.apk` -> `02_Magisk_Modules/custom/openautodash/system/priv-app/OpenAutoDash/` |
| **AstraLink** - de telefoon-app: daar waar je linkt | de telefoon | `com.astra.dash.companion` | `07_Source/Astra/android/astra-link` (`:companion`) | `gradlew :companion:assembleGithubDebug` | `companion-github-debug.apk` -> `01_APKs/custom/AstraLink.apk` |
| **Astra Herstel** - de reparatie-app | de unit (root) | `com.astra.herstel` | `07_Source/Astra/android/astra-herstel` (`:herstel`) | `gradlew :herstel:assembleRelease` (CI doet dit) | `AstraHerstel.apk`; zet barhoogtes, overlays, de module en instellingen terug en installeert zijn eigen assets |
| **QuickController** - de bal | de unit | `com.astra.quickcontroller` | `07_Source/astra_quickcontroller/` | `python build.py` | `AstraQuickController.apk` -> `01_APKs/custom` **en** in de Herstel-assets |
| Gedeeld protocol | beide kanten | Gradle `:link`, `:unitproto` | `07_Source/Astra/android/protocol-link`, `android/protocol-unit` | mee met de app-builds | de berichten (`LinkMessages.kt`); geen APK |
| 3D | de unit (Astra + de modal) | `com.qf.astra3d` | `08_3D_Scenes/` + `astra-launcher/src/main/assets/astra3d/` | `build_astra3d_overlay_apk.py`, `build_canbus_3d_doors.py` | de auto-tegel op het dashboard en de deur/gordel-popups |
| **Android Auto** - de andere "auto-app" | de unit + de telefoon | `com.andrerinas.headunitrevived` | `01_APKs/custom/OpenHeadunit_Fork_Auto.apk`, bron `07_Source/open-headunit_fork` | eigen fork-build (Android Studio) | de ontvanger op de unit; de telefoon levert het beeld via de WiFi-helper |
| Ontwerp | deze PC | - | `09_Design/` | - | logo's, templates, screenshots: input voor de builders |
| Snapshot en gereedschap | deze PC | - | `11_Unit_Snapshot/`, `10_Tools/` | - | bewijs van de unit-state; pull/restore/backup-scripts |

## Een wijziging, en wat je daarna herstart

| Je hebt dit aangeraakt | Het landt in | Om het te zien |
|---|---|---|
| de RRO-overlays, de topbar-layout, het rode accent | `com.android.systemui`, `com.qf.navigationbar` | overlay opnieuw installeren + `cmd overlay enable`, dan `killall com.android.systemui` (topbar/QS) of `killall com.qf.navigationbar` (onderbalk) |
| de module, `NavBarFx` / `SfMove` / `AppFreeze` | `com.qf.navigationbar` | `killall com.qf.navigationbar` |
| de module, `ShadeFx` / `QsFx` / `QsWidgets` / `VisRenderer` | `com.android.systemui` | `killall com.android.systemui` (of reboot) |
| de module, `SystemServerFx` / `SettingsRedirect` | `system_server` | **reboot** (vraag het de gebruiker eerst: de unit staat in de auto) |
| een bootscript | `/data/adb/service.d` | reboot |
| `qf_red_theme` (systeem-APK's, `services.jar`) | `/data/adb/modules` | reboot; de USB-rescue staat in `06_QF_Project_Config/USB_FIX_BOTTOMBAR/` |
| barhoogtes, verborgen apps | QF-config (`/data/QF/...`) | QF-projectupdate of reboot |
| Astra (`:app`) | `com.astra.dash` | `adb push` + `pm install -r`, dan de app opnieuw starten |
| AstraLink (`:companion`) | de telefoon | APK op de telefoon installeren (of de app update zichzelf) |
| Astra Herstel (`:herstel`) | de unit | installeren; de app controleert zichzelf tegen de nieuwste release |
| QuickController | `com.astra.quickcontroller` | `adb install -r`, dan de toegankelijkheidsdienst weer aan (het bootscript doet dat ook) |

## Bron en spiegel: waar staat het echte bestand

Regel uit `OrchestratorAIs.md` §4a2: **een bestand heeft een canonieke plek en een spiegel, en je
werkt ze in dezelfde stap bij.**

| Onderdeel | Canoniek (hier bewerken) | Spiegel (dezelfde stap) |
|---|---|---|
| Astra, AstraLink, Herstel | `07_Source/Astra/...` - sinds 2026-12-06 de enige kopie (submodule, geen spiegel meer) | - |
| QuickController | `07_Source/astra_quickcontroller/src/` | `01_APKs/custom/AstraQuickController.apk` + `Astra/android/astra-herstel/src/main/assets/` |
| LSPosed-module | `07_Source\custom_bars_only\astra_sysui_motion\src\` (canoniek, sinds 2026-12-06 in `PA`) | `03_LSPosed_Module/astra_sysui_motion/src/` |
| module-APK | `07_Source\custom_bars_only\AstraSystemUIMotion.apk` | `01_APKs/custom/AstraSystemUIMotion_LSPosed.apk` + `Astra/android/astra-herstel/src/main/assets/AstraSystemUIMotion.apk` |
| de RRO's | `07_Source\custom_bars_only\overlay_*.apk` (gebouwd door `07_Source/build_tools`) | `04_Overlays_and_SystemUI/overlays/` + de module + de Herstel-assets |
| Astra-APK | `07_Source/Astra/android/astra-launcher/build/outputs/apk/github/debug/` | `02_Magisk_Modules/custom/openautodash/system/priv-app/OpenAutoDash/` (de losse kant-en-klare launcher staat niet in `01_APKs/custom`: die hangt aan de module) |


## Wat er nu in `PA` staat, en wat er nog buiten staat

Op 2026-12-06 zijn de laatste twee blokken die nog in `DL` zaten naar `PA` verhuisd, met de
scripts die ze gebruiken mee omgezet:

| Nu in `PA` | Wat het is |
|---|---|
| `07_Source\custom_bars_only\` (1.728 MB, 4.541 bestanden) | de werkmap van de thema-keten: de **canonieke bron van de LSPosed-module**, `bar_labels`, `_tools` (de draagbare JDK-17) + `_jdk.zip`, `signing_key` (**testkey/testcert voor elke gepatchte systeem-APK**), `design_assets` (`red_day`/`red_night`/`custom_v1`), `from_headunit` (stock APK's om opnieuw te patchen), de gebouwde APK's en alle probe-dumps |
| `07_Source\Nodig_Voor_Deuren_Modal\` (284 MB) | de uitgepakte 3D-bronnen voor `build_astra3d_overlay_apk.py` |
| `07_Source\preloadapp\` (4 MB) | de stock `QF_NavigationBar_GongBanVS.apk` die `build_and_sign_red_apk.py` ombouwt |
| `07_Source\Template\`, `07_Source\Modals\` (4 MB elk) | de Illustrator-templates (`genereer_illustrator_templates.py`, `genereer_rode_zones.py`) en de modal-bronnen (`export_modals_kit.py`) |
| `07_Source\USB_FIX_BOTTOMBAR\` (11 MB) | wat `build_usb_rescue_bottombar.py` schrijft (de versie die meegaat staat in `06_QF_Project_Config`) |
| `09_Design\screenshots\headunit_live\` (484 stuks, 52 MB) | de live schermafdrukken van de unit (`crop.py`, `zoom.py`, `sb_watch.ps1`, `export_modals_kit.py`) |

`custom_bars_only`, `Nodig_Voor_Deuren_Modal` en `USB_FIX_BOTTOMBAR` staan in `.gitignore`, net als
`private/`: 1,7 GB werkmateriaal met een JDK en test-keys hoort niet in een commit. De **spiegelbare**
delen staan wel in git (`03_LSPosed_Module`, `04_Overlays_and_SystemUI`, `01_APKs`, de modules).

**De builders zoeken hun wortel nu zelf:** elk script in `07_Source/build_tools` begint met
`ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))` (= `07_Source`) in plaats van
het oude `Downloads`-pad, en de `.ps1`-installers met `$root = Split-Path -Parent $PSScriptRoot`.
Gecontroleerd op 2026-12-06: 24 scripts compileren, elke `ROOT`/`CBO`/`SHOTS` wijst binnen `PA`,
en de eerste map die elk script aan zijn wortel plakt bestaat. Eén echte bouw gedraaid als bewijs:
`python build_bar_labels.py` → `BUILT bar_labels.apk (22.565 bytes)`.

Twee dingen om te weten:
- `03_LSPosed_Module\build_sysui_motion.py` is **niet** zelfstandig te draaien (het importeert
  `build_qf_framework_rood`, dat naast de kopie in `07_Source/build_tools` staat). Gebruik die.
- De canonieke module-bron heeft 18 `.java`-bestanden, de spiegel 17 (er ontbreekt er één,
  `KeyFx.java`) en in de spiegel staan 3 bestanden open van iemand anders. Bouw dus altijd uit
  `custom_bars_only` en werk de spiegel daarna bij - niet andersom.

Wat er daarna nog in `DL` staat is **archief**, geen bouwmateriaal:

| In `DL` | Wat het is | Grootte |
|---|---|---|
| `OpenHeadUnit` | de upstream waar onze fork uit komt (de fork zelf staat in `07_Source/open-headunit_fork`) | 652 MB |
| `android-29-google_apis-x86_64-image.zip` | reservekopie van de emulator-systeemimage | 1.254 MB |
| `Astra.apk`, `AstraLink.apk`, `CarConnect.apk` | oude gebouwde APK's van voor de verhuizing | 350 MB |
| `Dashwheel Fork\Astra-main.zip` | de originele download van de repo (overbodig) | 19 MB |
| `backups`, `default_launcher`, `other_launcher`, `Folder wat niet in deze update.zip hoort`, `Astra QF001 K706 Project Logo`, `picture`, `tools` | oud beeldmateriaal, stock-launchers en QF-rommel | ~210 MB |

Daar is niets van nodig om te bouwen of om een unit te herstellen; het staat er als reserve.

## Wat is oud binnen `PA` (kandidaten om weg te gooien)

Niets hiervan is nodig om te bouwen of om de unit te herstellen; het staat er als historie.

| Pad | Wat | Grootte |
|---|---|---|
| `.old (12-4)\` | snapshot van het hele project van voor de herstructurering (4 dec) | 1.081 MB, 28.030 bestanden |
| `07_Source\Astra_mirror_OLD_2026-12-06` | **al weg**: staat nu op `Desktop\backup\` | 871 MB (buiten `PA`) |
| `07_Source\astra_herstel_standalone\` | de 3-bestanden-voorloper van Herstel; het echte werk zit in `Astra\android\astra-herstel` | 20 KB |
| `07_Source\downloaded_originals\` | `Astra-main.zip`, `open-headunit-main.zip` | 31 MB |
| `07_Source\open-headunit_fork\` | de fork-bron van de Android Auto-ontvanger (alleen nodig als je die opnieuw bouwt) | 36 MB |
| `07_Source\retired\bar_labels\`, `07_Source\vuglow_app\` | vervangen werk (VuGlow is vervangen door de LSPosed-visualizer) | klein |
| `01_APKs\custom\retired\`, `01_APKs\downloaded\retired\`, `05_Boot_Scripts\retired\` | terugrolbare oude APK's en scripts | klein |
| `07_Source\Astra\android\astra-launcher\build` (1.123 MB), `astra-link\build` (220 MB), `.gradle` (122 MB) | bouwuitvoer; git-ignored en wordt bij de volgende build opnieuw gemaakt | 1.465 MB |

## De drie regels die dit bij elkaar houden

1. **Een bestand, een plek.** Bewerk de canonieke kopie, nooit de spiegel.
2. **Spiegel in dezelfde stap.** Module-APK en QC-APK horen ook in de Herstel-assets, anders
   repareert Herstel een unit naar een oude versie.
3. **Een APK die op de unit werkt, is nog geen APK die in de repo staat.** Na een geslaagde build
   `01_APKs/` bijwerken, en bij de launcher ook de `openautodash`-module.

