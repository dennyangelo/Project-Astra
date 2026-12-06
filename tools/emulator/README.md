# The head unit, on the PC

The real unit is a ROCO **K706** (QF001, UIS7862s): Android 10 (**API 29**), a
**768 × 1024** panel at **160 dpi** — 768 × 1024 dp, portrait. That is what
`unit.ps1` writes into an AVD, so the dashboard is laid out at the same size
as on the unit instead of at a phone's.

Everything below runs from the repository root:

```powershell
.\tools\emulator\unit.ps1              # first time: write the AVD, boot it, install Astra, launch
.\tools\emulator\unit.ps1 install      # after a code change: build + install + relaunch
.\tools\emulator\unit.ps1 logs         # the tags that matter, following
.\tools\emulator\unit.ps1 shot         # a screenshot into tools/emulator/shots/
.\tools\emulator\unit.ps1 status       # panel, density, firmware props, root, what is installed
.\tools\emulator\unit.ps1 props        # the unit's own QF001 properties (qf001-props.txt)
.\tools\emulator\unit.ps1 settings     # the unit's own Settings rows (qf001-settings.txt)
.\tools\emulator\unit.ps1 layers       # what comes over from the unit and what cannot, layer by layer
.\tools\emulator\unit.ps1 chrome       # the unit's bars, panels and menus, tried on the AVD: what it answers
.\tools\emulator\unit.ps1 factory      # the 8888 menu, row for row, read off the unit (qf001-factory.txt)
.\tools\emulator\unit.ps1 scenario qf001   # the QF firmware + those properties and settings + a relaunch
.\tools\emulator\unit.ps1 scenario drive   # a GPS fix every second (Ctrl+C stops it)
.\tools\emulator\unit.ps1 scenario ring    # the fake phone rings
.\tools\emulator\unit.ps1 scenario fyt     # the emulator becomes an FYT unit (see tools/fakeunit)
.\tools\emulator\unit.ps1 magisk       # the unit's own Magisk manager app (icon only, no daemon)
.\tools\emulator\unit.ps1 stop
.\tools\emulator\unit.ps1 wipe -Force  # throw the AVD and its data away
```

`install` pins `ANDROID_SERIAL` to the emulator, so a real unit that is on adb
over Wi-Fi at the same time is never overwritten.

## Android Studio

The AVD is a normal device: pick **Astra_QF001_K706** in the device dropdown and
press Run on the `app` configuration (`githubDebug`). For a layout change,
**Apply Changes** is faster than a full install; for anything else `install`
above is the same thing from a terminal.

First time only: SDK Manager → **Android 10 (API 29)**, image *Google APIs,
x86_64*, and *Android Emulator*. `WHPX` is used automatically on Windows.

## What it reproduces, and what it cannot

| The same as the unit | Not on the emulator |
|---|---|
| Android 10 / API 29, so the app takes its Android 10 branches | the QF firmware itself (`com.qf.framework`, `mcu_service`, the MCU stream); its *properties* and its *Settings rows* are mirrored, see below |
| 768 × 1024 at 160 dpi: every dp and every tile is where it is on the unit | Bluetooth, at all: the emulator has no HCI, so Astra Link's RFCOMM path is dead |
| GPS (`adb emu geo fix`), speed, distances, the trip log | hotspot / AP mode: `HotspotOn` can only report `ASKED`/`FAILED` here |
| the app's own Compose UI, gestures, the modal, the belt alert | the SystemUI and overlay work (`04_Overlays_and_SystemUI`, the LSPosed module) |
| CAN speed/revs, wheel keys, a ringing phone — through `:fakeunit` | the reversing camera, the second display, sleep/wake, the boot logo |
| the app's own checks on which family and firmware it is on | a rooted app: the image's `su` is setuid for the shell only (see below); the Magisk *app* can be installed for looks (`unit.ps1 magisk`), without a daemon |
| the unit's own Settings rows — 413 of them across `system`/`secure`/`global`, the QF car rows included (`unit.ps1 settings`) | the MCU: a separate chip on the SoC's UART answering a binary FYT frame protocol. An AVD has no such port; `:fakeunit` imitates its *broadcasts*, not the chip |
| Astra's notification access, so the media and the directions tiles get fed | the vendor software: `com.syu.ms` (the SYU firmware) and `com.qf.framework`, `/system/preloadapp/*`, the QF settings screens — native arm code behind a platform signature |
|  | the boot layer: the AVD boots the SDK's `kernel-ranchu` + `ramdisk.img`, not the unit's `boot.img` (arm64, Unisoc), so none of the unit's init and no MCU service exists here |

That table has three layers in it, and it is worth keeping them apart, because
"why is this just Android and not the firmware" has three different answers:

1. **The SoC and Android.** Reproduced: same API level, same panel, same dp. The
   AVD is a UIS7862s-shaped Android 10 in everything Astra can ask it.
2. **The firmware.** Reproduced as *data and behaviour*, never as code. Its
   properties (`unit.ps1 props`) and its Settings rows (`unit.ps1 settings`) are
   copied off the unit, and `:fakeunit` sends what its MCU stream broadcasts. The
   firmware's own binaries are refused by two different walls, and it is worth
   naming which app hits which. The unit answers
   `ro.product.cpu.abilist = arm64-v8a,armeabi-v7a,armeabi` where the AVD answers
   `x86_64,x86`, so the two apps that carry native code answer
   `INSTALL_FAILED_NO_MATCHING_ABIS`, from two different sets of libs:
   `com.qf.framework` ships arm64-v8a *and* armeabi-v7a (`libdsp-native-lib2.so`,
   `libc++_shared.so`), while `com.qf.carsettings` ships only armeabi and
   armeabi-v7a (`libmsusb.so`, `libusb101.so`) — the 8888 menu's app is the one
   32-bit holdout of the set, and would fail on an arm64-only unit too. The ones
   that have no
   native code at all — `com.qf.navigationbar` (2.3 MB of dex, no `lib/`),
   `com.qf.vehicle`, the QF launcher, `com.qf.theme` — declare
   `sharedUserId="android.uid.system"` and are signed with the vendor's platform
   key, so they answer `INSTALL_FAILED_SHARED_USER_INCOMPATIBLE: no signatures
   that match those in shared user android.uid.system`. And the overlays answer a
   third thing: `com.qf.overlay.systemui.topbar` is signed with a different
   certificate than `com.android.systemui` and lacks a `targetName`; the pre-Q
   ones (`com.qf.overlay.navbar.compact`, `com.qf.overlay.carsettings.red`) "must
   target Q or later, or be signed with the platform certificate". Copying more
   files moves none of the three — which is why only the data comes over. The
   exact strings are in `unit.ps1 chrome`, and in the section below.
3. **The MCU.** Not reproduced at all, and not reproducible in an AVD: a separate
   microcontroller that talks to the SoC over a UART in binary frames, which is
   why the unit's firmware needs `mcu_service` and root to open the port. That is
   also why `McuReader`'s real path is unit-only work and only its parsing is
   tested.

`.\tools\emulator\unit.ps1 layers` prints those three (plus the boot layer) with
what each looks like here. What actually runs the firmware is the unit, or a
second unit of the same build on a bench — no emulator does, and none of the
"copy the whole firmware" routes ends anywhere else: the unit's `boot.img` is a
36.7 MB Unisoc kernel with its own device tree, which `ranchu` cannot boot, and
the vendor APKs are arm64 libs behind a platform signature.

The guest keeps the emulator's own identity on purpose. The dashboard reads
`Build.FINGERPRINT` / `MODEL` / `PRODUCT` / `HARDWARE` (`isEmulator` in
`DashComponents.kt`) to know it is on an AVD and shows a placeholder instead of
the MapLibre map, which crashes on the emulator's software renderer. Faking
`ro.product.model` (an `ro.*` that init will not let `emulator -prop` override
anyway) would take that branch away and bring the crash back.

## The unit's own chrome

"What about the controls, the topbar, the bottom bar, the custom settings menu
with 8888 — everything that was custom?" Worth separating, because half of it is
already here:

- **The bars and controls the driver touches are Astra's own code**: `TopBar.kt`
  (Apps, the layout picker, the clock, the OBD pill, ⋮), `BarItems.kt`,
  `BarNavKeys.kt`, `BarAutoHide.kt`. They are Compose, they draw at 160 dpi, so
  they are identical in the AVD and in the car — that *is* the bar in
  `unit.ps1 shot`. On the unit, the vendor's nav bar sits *behind* it.
- **The layer behind it is the unit's own apps**, and those can be handed to the
  AVD as they are. `.\tools\emulator\unit.ps1 chrome` tries every one of them
  and prints what the package manager answers. Measured on 2026-12-06:

| What the driver sees | Package | The AVD's answer |
|---|---|---|
| the bottom bar, its swipe zones, the volume / Bluetooth popups | `com.qf.navigationbar` | `INSTALL_FAILED_SHARED_USER_INCOMPATIBLE` (android.uid.system) |
| the airco panel and the CAN popups | `com.qf.vehicle` | `INSTALL_FAILED_SHARED_USER_INCOMPATIBLE` |
| the app drawer | `com.android.launcher.horizon` | `INSTALL_FAILED_SHARED_USER_INCOMPATIBLE` |
| **Car Settings, the menu behind 8888** | `com.qf.carsettings` | `INSTALL_FAILED_NO_MATCHING_ABIS: Failed to extract native libraries, res=-113` |
| the Settings app (its 413 rows come over as data) | `com.android.settings` | `INSTALL_PARSE_FAILED_NOT_APK` |
| the framework those apps call | `com.qf.framework` | `INSTALL_FAILED_NO_MATCHING_ABIS` |
| the theme package | `com.qf.theme` | `INSTALL_FAILED_SHARED_USER_INCOMPATIBLE` |
| the SystemUI itself (patched: legacy recents) | `com.android.systemui` | `INSTALL_FAILED_INVALID_APK: is a persistent app. Persistent apps are not updateable.` |
| the red status bar / topbar | `com.qf.overlay.systemui.topbar` | signed with different certificates than its target, and no `targetName` |
| the 30% high nav bar | `com.qf.overlay.navbar.compact` | must target Q or later, or be signed with the platform certificate |
| the red Car Settings theme | `com.qf.overlay.carsettings.red` | same |
| bar labels (ours) | `com.qf.barlabels` | installed |
| SystemUI motion (ours) | `com.astra.systemui.motion` | installed |
| the 3D modal (ours) | `com.qf.astra3d` | installed |

So 3 of 14 install, and they are the three we wrote: they run, and have nothing
to attach to here (bar labels with no bar to label). The 8888 menu is not a
setting we forgot to copy — it is `com.qf.carsettings`, an app with 32-bit
native code that talks to `com.qf.framework` and the MCU; there is no version of
that which runs on an x86_64 guest. Its *contents*, though, do come over, as
data and as the next section. The same goes for the vendor nav bar: it declares
`android.uid.system`, so it is refused before it ever gets to start.

The APKs come from the pulled firmware: `custom_bars_only/`, `default_launcher/`
in the folder above `Dashwheel Fork`. `chrome` finds it on its own; if the tree
was moved, `-From <folder>` points at the folder that holds
`custom_bars_only/`. Without an emulator running it prints the answers above and
says so.

## The 8888 menu

Of all the vendor UI, that menu is the one whose *content* can come over even
though none of it runs here. It is `com.qf.carsettings`'
`FactorySettingsActivity`, and it is reachable on the unit directly — the list
does not ask for the `8888` password when the activity is started on its own
(the prompt is Car Settings' own door in front of it):

```powershell
.\tools\emulator\unit.ps1 factory          # read it off the unit and print it
.\tools\emulator\unit.ps1 factory -Save    # read it again and rewrite qf001-factory.txt
```

The verb starts the activity, takes a `uiautomator dump` per screen while
scrolling 250 px at a time, compares what it read against `qf001-factory.txt`
and prints the menu as the screen draws it (`shots/20261206-factory-menu.png` is
its top screen — numbered rows in cards, chevrons where a row opens another
screen, switches where it sets one):

```
  1  Car model(Serial port device)                          [Raise]-[Opel]-[Astra]-[11-15(J)]
  2  Steering Wheel Setting
  3  Screen touch button study
  ...
 47  Import FactorySet

47 rows, numbered 1 to 47 on the screen itself.
Same as qf001-factory.txt, row for row.
```

`qf001-factory.txt` is `number|label|value`, in screen order, with a switch as
`on` / `off` and a pair of radio buttons with the checked one in brackets
(`USB2.0 / [USB1.1]`). Its header records what the file is and why it is the
copy. Three things about it were wrong at first and are worth keeping:

- **47 rows, not 43.** A first pass at 600 px per screen looked as if the menu
  skipped rows 11, 12, 24 and 36 — it does not: those are Video floating play,
  Navigation multi-window display, Knob Set2 and Colorful Light Switch. The
  screen numbers its rows 1..47 and draws all of them; the gaps were the
  reader's, and the verb now steps under three rows at a time so it cannot
  happen again.
- **The password is a literal.** `8888` sits in the app's own dex as a plain
  string; nothing is hashed or derived.
- **The values are not files.** Exactly one row is Settings — row 1:
  `global.KeyCarBand=carband_opel`, `global.KeyCarVersion=astra_j_11_all` and
  `system.can_current_car_mode`, which is what `settings` and `scenario qf001`
  already put in the AVD. The other 46 go through `com.qf.framework`'s
  `TRANSACTION_restoreFactorySettings` binder into the MCU, so this file records
  the menu: it can be read, diffed and ported, but not written back from here,
  and no copy of the app would draw it without the vendor service.

`scenario drive` sends one fix a second from `52.0907, 5.1214` (Utrecht) at
about 54 km/h; `-Lat` / `-Lng` / `-Seconds` change that. A single fix:

```powershell
adb emu geo fix 5.1214 52.0907     # longitude first, as the console wants it
```

The emulator is a unit that *has* its own GPS, which is the interesting case
for `PhoneGps`: the phone's fix only stands in when the unit has none. To see
that path, take the guest's GPS away and put it back:

```powershell
adb shell settings put secure location_mode 0   # no provider: the phone would stand in
adb shell settings put secure location_mode 3   # back on: the unit takes over again
```

## Astra Link, and why pairing is hardware work

The companion app is installed alongside Astra, and its UI can be tried. The
link itself cannot be brought up here: the unit dials the phone's hotspot
gateway, or pairs over Bluetooth first — and the emulator has neither an AP
nor a Bluetooth controller. Two emulators cannot reach each other either: each
sits behind its own NAT, and the UDP probe (`LINK_PORT + 1`) that finds a peer
on the same Wi-Fi is not passed between guests. So `HotspotOn`,
`LinkCarrier.AUTO`'s Bluetooth attempt and the seek-over-the-link are checked
on the unit with the phone, not here.

What *is* worth watching on the emulator: the app must stay quiet and
healthy when there is no phone at all (no repeated wake-ups, no dialling in a
loop, the tiles showing their unlinked state). `logs` follows `PhoneLink` and
`LinkSession` for exactly that.

## The unit's own properties

The firmware's properties decide a lot of what the dashboard does: which QF
project this is, the panel it is turned by, the MCU it talks to, whether the
ignition is on, the car's Bluetooth name, the battery voltage the MCU
publishes. `qf001-props.txt` holds them exactly as they were read off the unit
(`getprop`, 2026-12-06; the whole dump is `11_Unit_Snapshot/props.txt`), and

```powershell
.\tools\emulator\unit.ps1 props            # 74 properties, read back and checked
.\tools\emulator\unit.ps1 scenario qf001   # the same, plus the QF family and a relaunch
```

`props` roots the guest first (`setprop` on a `sys.*` is refused to a plain
shell), sets the lot in one command, and reads all of `getprop` back to say
which of them the guest refused. What the emulator then says:

```
QF firmware QF05.V02.13.20251124.004121 (props applied)
```

and in `logcat -s UnitPlatform`:

```
firmware QF (detected QF, score 4): prop sys.qf.is.acc.on=true, prop persist.sys.qf.launcher=com.astra.dash
```

— the same two strong rules the unit answers with. `ro.*` is not in the file on
purpose: a running Android will not let it change, and the guest keeps its own
identity there (next section). A `persist.*` line is sticky across reboots; the
`sys.*` lines are volatile, as on the unit, and `props` sets both again. Nothing
in the file is invented: refresh it from the unit when the firmware changes.

## The unit's own Settings

The properties say *which* firmware it is; the Settings rows say *how the car is
configured* — the CAN box, the car model, the AC/radar/door switches, the volumes,
the sleep behaviour, the vendor's own `Key*` and `can_*` rows. That is data the
firmware stores, not code, so it can come over: `qf001-settings.txt` holds 413
rows read off the unit (`settings list system` / `secure` / `global`, 2026-12-06;
the whole dump is in `PA\11_Unit_Snapshot\settings_*.txt`).

```powershell
.\tools\emulator\unit.ps1 settings         # 413 rows in one push, five read back
.\tools\emulator\unit.ps1 scenario qf001   # properties + settings + the QF family + relaunch
```

`settings` roots the guest, pushes one shell script (413 `adb shell` round-trips
would take a minute) and runs it there, then reads five keys back out of the
three namespaces, so a silent refusal shows up instead of a green line. What the
emulator then says:

```
QF settings [Opel] - [Astra] - [11-15(J)] (applied)
```

— the car's own row out of `Settings.System`, and in `adb shell settings list
system` the rest of them: `KeyCanProvider=canprovider_raise_2e`,
`KeyCarVersion=astra_j_11_all`, `can_box_version=GM-RZ-01-0017-N1`,
`acc_state=1`, `volume_music=9`, `screen_off_timeout=2147483647` (the unit never
sleeps).

Not everything comes over, and the generated file's header lists what stayed
behind with its reason. Two groups are worth naming here:

- **Would make the emulator less like the unit, not more:** the brightness rows
  (the unit's panel scale is `10` of 255 — copied over, an emulator is nearly
  black), the navigation-bar rows (the AVD draws its own bar, the unit has none,
  and `nav_bar_force_visible` would put it over Astra's own bar), the keyboard
  list, and GMS's `Phenotype_flags` blob.
- **Permission state, not configuration:** `enabled_notification_listeners`,
  `enabled_accessibility_services`, `enabled_input_methods`, `accessibility_enabled`.
  NotificationManager and AccessibilityManager own those strings and rewrite
  them, so writing the unit's list does not copy a grant, it *drops* the AVD's
  own — Astra showed its "Notification access needed" cards the first time this
  was tried. `boot` and `install` therefore grant what Astra has on the unit
  through the managers (`Set-UnitPermissions`):

  ```
  Notification access: com.astra.dash, as on the unit.
  ```

  The unit's list also names Astra's `SplitAccessibilityService`, but the manifest
  declares it `exported="false"`, so AccessibilityManager cannot bind it there
  either: that entry is inert on both machines and this tool does not chase it.

Refresh the file when the firmware changes; it is generated, not hand-edited:

```powershell
.\tools\emulator\gen-qf001-settings.ps1 -Snapshot 'C:\Users\denny\Documents\Project Astra\11_Unit_Snapshot'
```

## Root, `su`, Magisk

`adb root` works: the Google APIs image is a userdebug build, so the shell runs
as root, `setprop` on `sys.*`/`persist.*` is allowed, and `pm grant` may hand out
`WRITE_SECURE_SETTINGS` and `READ_LOGS` (they are `development` permissions),
which `unit.ps1` does after every install.

An **app** calling `su -c …` gets `Permission denied`, and that is not a missing
binary: the image does have `/system/xbin/su` (`rwsr-x--- root shell`,
`u:object_r:su_exec:s0`), setuid for the shell only. `run-as com.astra.dash
/system/xbin/su -c id` shows it: `exec failed for /system/xbin/su: Permission
denied`. So the emulator is an *unrooted* unit as far as Astra is concerned:
`PrivApp`, the PMPatch3 route, the Reglink whitelists and the host file — the
paths that run `su` — cannot be tried here. They are checked on the unit, which
is Magisk 27.0 rooted (`/data/adb/magisk`, the Magisk app, `su -v` = `27.0:MAGISKSU`).

Why not put Magisk in the AVD: Magisk's own install flow is *patch a boot image,
then flash it*, and an emulator has no boot image to patch — the AVD boots the
SDK's `kernel-ranchu` and the system image's `ramdisk.img`
(`system-images/android-29/google_apis/x86_64/`, 898 444 bytes), there is no
`fastboot` and no `vbmeta`. The unit's `boot.img` (header v2, 36 700 160 bytes,
Android 10, Unisoc arm64) is nothing the emulator can boot, and the reverse is
just as true. The only emulator-shaped route would be patching that SDK ramdisk
by hand (`magiskboot cpio`) and booting with `emulator -ramdisk …`, on a throwaway
clone — Magisk 27 does not support it, it needs `-writable-system`, and it would
put the demo AVD the rest of this tool depends on at risk, for paths that are
unit-only anyway.

**The app, though, can be here.** `.\tools\emulator\unit.ps1 magisk` installs the
manager the unit itself runs, pulled off the unit with its own `su` into
`%LOCALAPPDATA%\Astra\emulator\apk\magisk-<version>.apk` (`-Apk <file>` takes an
APK instead, and a cached one is reused when no unit is attached). It then shows
in the app list like any other app, which is all it is there for: the list and a
screenshot match the car. What it cannot do is root the AVD — it opens on Home
with `Magisk  Installed N/A / Zygisk No / Ramdisk Yes` and offers to install
Magisk, which needs a boot image this machine does not have, and the Superuser
tab has no daemon to talk to. `status` keeps that honest:

```
Magisk app  installed, without a daemon (icon only)
```

It is opt-in (`run` and `install` do not do it), so a clean AVD stays clean, and
Astra never looks for `com.topjohnwu.magisk` — only for `su` — so no test changes.
One thing this makes visible: on the unit the **app** is 30.6 (30600) while the
**daemon** is 27.0 (27000). The manager and the daemon it drives are two separate
installs and either may be newer; the app's Home screen names the daemon it found,
which is how it showed 27.0 in the car and N/A here.

That last part is not hypothetical: the unit's boot partition is **already**
Magisk-patched, so there is nothing to root there either. `sha256sum
/dev/block/by-name/boot` matches the archived `boot_QF001.20260720.131849.img`
(`5c6bd24b…`), and inside its ramdisk sit `init` = magiskinit, `overlay.d/sbin/
magisk32.xz`, `magisk64.xz`, `stub.xz` and `.backup/.magisk` with
`KEEPVERITY=true`, `PREINITDEVICE=cache`. The running Magisk reports
`27.0:MAGISK:R` / `27000` with `magisk --path` = `/sbin`. The *other* archived
image, `PA\11_Unit_Snapshot\boot\DO_NOT_FLASH_magisk_patched_other_firmware.img`,
has the same Magisk build but a **different kernel**
(18 546 700 B, sha256 `46b73914…` vs the live `7bd1ae43…`) and a different source
hash in `.backup/.magisk` — Magisk never patches a kernel, so it came from a
different firmware build: a spare, never the restore image. Do not flash it. The
rules that decide *whether* to use root are unit-testable as plain Kotlin, and
that is where they are tested (`HotspotRulesTest`, `PhoneGpsRules`,
`RootShellSessionTest`, …).

## The panel, in one table

| Property | Value |
|---|---|
| `wm size` | 768x1024 |
| `wm density` | 160 |
| Android | 10 (API 29) |
| ABI | x86_64 (the image's) |
| RAM / cores | 3 GB given at launch (the AVD asks 4 GB, like the unit), 4 cores |

`-Memory 2048` when the emulator refuses to start with *"Insufficient RAM free"*:
that message means the PC's commit charge is full, not that the AVD is wrong.

The AVD that was already on this PC, `QF001_Vertical_-_768_x_1024`, has
`hw.lcd.density=120`: at 120 dpi the same 1024 px are 1365 dp, so everything
was drawn about a third smaller than on the unit. That is the whole reason
this profile exists.

## When it will not boot

| Message | What it means |
|---|---|
| *No initial system image for this configuration!* | the Android 10 image in the SDK is incomplete: `system.img` (~3.2 GB) is missing. Reinstall `system-images;android-29;google_apis;x86_64` in the SDK Manager. It had gone missing on this PC once. |
| *Insufficient RAM free for launching emulator* | the PC's commit charge is full: `.\tools\emulator\unit.ps1 boot -Memory 2048`. |
| The emulator never appears in `adb devices` | `emulator -accel-check` must print `WHPX … is installed and usable`. |
| The guest boots but `adb` says *offline* for minutes | the AVD's snapshot is spoiling it: `.\tools\emulator\unit.ps1 stop`, then `boot -Cold`, or `wipe -Force` and `run` again. |
