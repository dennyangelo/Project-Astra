# Project Astra

Everything that turns a stock **QF001 K706** head unit (UIS7862A, Android 10, 768×1024)
into the Astra setup of the Opel Astra, in one place: apps, LSPosed module, Magisk
modules, overlays, boot scripts, QF config, 3D scenes, designs and the tools to
pull a fresh copy off the unit.

- **What every file is, where it comes from and at which level it runs:** [INVENTORY.md](INVENTORY.md)
- **Which layer runs where (unit / phone / PC), and what to restart after a change:** [LAGEN.md](LAGEN.md)
- **State of each project, how to build it, rules for working on it:** [HANDOFF.md](HANDOFF.md)

## Layout

| Folder | Contents |
|---|---|
| `01_APKs/` | Ready-to-install APKs. `custom/` = ours, `downloaded/` = third-party (named by package). Apps that live inside a Magisk module (Astra, Astra 3D Modal, the patched QF/SystemUI apps) are only there |
| `02_Magisk_Modules/` | `custom/` = our modules (`qf_red_theme`, `openautodash`) as folders; `downloaded/` = third-party modules as `.tgz`, as installed on the unit |
| `03_LSPosed_Module/` | Astra SystemUI Motion: source + build script |
| `04_Overlays_and_SystemUI/` | RRO overlays installed as apps (the newer copies; the module holds its own) and the older rebuilt QF bottom bars |
| `05_Boot_Scripts/` | `service.d/` = the live Magisk boot scripts; `helpers/`, `retired/` |
| `06_QF_Project_Config/` | QF project config, USB rescue update, stock launchers, stock firmware pulls |
| `07_Source/` | `Astra/` (git submodule: launcher, Astra Link, Herstel), build scripts for every patched APK/overlay, Open Headunit fork, VuGlow, downloaded originals |
| `08_3D_Scenes/` | Opel Astra 3D door/seatbelt models and the modal web scene |
| `09_Design/` | Logos, bottom-bar/airco templates, modals, screenshots |
| `10_Tools/` | `restore_to_unit.ps1` (put it all on a unit), `pull_from_unit.ps1` (refresh this repo from the unit), Astra backup/restore |
| `11_Unit_Snapshot/` | Package lists, overlay states, LSPosed scopes, settings; `app_data/` (MacroDroid, ViPER), Astra app backups |
| `private/` | Keys, passwords and RustDesk's app data: **git-ignored**, never committed. Keep your own copy |

Binaries (`*.apk`, `*.jar`, `*.zip`, `*.tgz`, …) are stored with **Git LFS**. After
cloning: `git lfs pull` and `git submodule update --init`.

## Put it all on a new (or re-flashed) unit

Every file has one place in this repo; nothing is stored twice. Order matters: every
step needs the one before it.

**By hand (once):**

1. **QF config.** Copy `06_QF_Project_Config/USB_STICK` to a USB stick (or use
   `project_files/`) and apply it as a QF project update. This sets the launcher, the
   hidden apps and the bar heights. Broken bottom bar → `USB_FIX_BOTTOMBAR`.
2. **ADB.** Turn on developer options and USB/WiFi debugging, then `adb connect <ip>:5555`.
3. **Root.** Patch the boot image with Magisk 27 and install the Magisk app
   (`01_APKs/downloaded/com.topjohnwu.magisk.apk`). In Magisk, turn on **Zygisk**.
   Make sure `adb shell` runs as root (Magisk → Superuser → Shell).

**Then the script does the rest** (from the repo folder, in PowerShell):

```powershell
.\10_Tools\restore_to_unit.ps1 -Step system -DryRun   # see what it will do
.\10_Tools\restore_to_unit.ps1 -Step system           # Magisk modules, boot scripts, QF bar config
adb reboot
.\10_Tools\restore_to_unit.ps1 -Step apps             # all APKs + overlays, app data, overlays on, astra_* settings
```

4. `-Step system` installs every module from `02_Magisk_Modules/` (ours and the
   downloaded ones), the boot scripts from `05_Boot_Scripts/service.d/` and the bar
   heights from `06_QF_Project_Config/unit_data_QF_project_etc/`.
5. `-Step apps` installs everything in `01_APKs/custom`, `01_APKs/downloaded` and
   `04_Overlays_and_SystemUI/overlays`, puts back the MacroDroid/ViPER data
   (`11_Unit_Snapshot/app_data/`) and RustDesk's (`private/app_data/`), turns on the
   overlays that were on, sets the `astra_*` settings, and switches on Astra
   QuickController (the floating ball) with its rights.
6. **By hand, the script prints it:**
   1. In LSPosed, enable **Astra SystemUI Motion** with scope *System Framework, System UI,
      com.qf.navigationbar, com.qf.carsettings*, and App Settings with *System Framework*.
      Then reboot.
   2. Open **Astra Herstel → "Herstel"**. It checks and fixes the rest: `icon_blacklist`,
      `policy_control`, USB host and the cam fix.
   3. Run `10_Tools/astra-backup/restore.bat` for the Astra data: dashboard layout, 3D car,
      maps and media.
   4. Reinstall the Play Store apps.

The script never grants root or LSPosed scope on its own, and never touches the screen.

**Same firmware only.** `qf_red_theme` replaces system parts (`services.jar`, QF
Framework, QF Canbus, SystemUI) with versions built for the firmware recorded in
`11_Unit_Snapshot/props.txt`. On another firmware they can stop the unit from booting, so
the script refuses to run. For a different firmware:
1. Pull the new stock APKs.
2. Rebuild them with `07_Source/build_tools` (HANDOFF.md, project 3).
3. Put the results in the module.
4. Run again with `-Force`.

## Keep it up to date

After changing something on the unit:

```powershell
.\10_Tools\pull_from_unit.ps1          # unit on WiFi ADB, root shell
git add -A; git commit -m "Unit snapshot <date>"
```

The pull sorts every file into its one place: our apps and overlays under their fixed
names, other apps as `01_APKs/downloaded/<package>.apk`, and nothing that is already inside
a module. (Running `git add -A` is fine in this repo. It only takes the folders above, and
`private/` and `.old*` are ignored.)
