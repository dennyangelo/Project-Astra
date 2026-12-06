# Handoff: all Astra projects

Read this before working on anything in this repo, human or AI agent. State as of
**2026-12-06**.

> **The move is done (2026-12-06).** The checkout is `07_Source/Astra` and builds there
> (cold build green, 115.2 MB APK); `DL\Dashwheel Fork\Astra-main` no longer exists. The theme
> chain followed the same day: `custom_bars_only` (incl. the module source, the portable JDK and
> the test signing keys), `Nodig_Voor_Deuren_Modal`, `preloadapp`, `Template` and `Modals` are now
> under `07_Source\`, and every builder works out its own root, so nothing is built in `Downloads`
> any more. `LAGEN.md` maps every layer: what runs on the unit, on the phone, and here.

## The unit

| | |
|---|---|
| Hardware | QF001 K706, UIS7862A (Unisoc), Android 10, 768×1024 portrait, Opel Astra |
| Root | Magisk 27.0 (Zygisk on), LSPosed 1.9.2, PMPatch3 (signature check off) |
| Access | `adb connect 192.168.2.25:5555` (WiFi ADB; the shell is root). RustDesk: see `private/` |
| Bars | status bar 65px (`/data/QF/protect_dir/project/etc/status_bar_height.config`), bottom bar 54px; both are drawn over full-screen apps |
| Logs of our module | `/data/adb/lspd/log/modules_*.log` (newest: `ls -t`) |

**Hard rules**

- **Never leave the unit unbootable.** `system_server` hooks (`SystemServerFx`) and
  `post-fs-data` changes need a reboot to test: keep a way back (Magisk safe mode,
  `adb`, the USB bottom-bar rescue).
- **Never inject input (taps or keys) while someone uses the screen.** The unit is in a
  car.
- **Never commit `private/`, keystores or passwords.**
- Settings are written through root (`su -c settings put ...`); some need
  `WRITE_SECURE_SETTINGS`.
- Granting root silently (editing `magisk.db`) is **off limits**: the user grants root
  through the Magisk prompt.

## Projects

### 1. Astra launcher, Astra Link, Astra Herstel: `07_Source/Astra` (submodule)

- Repo: `git@github.com:dennyangelo/Astra.git`, branch `main`. Kotlin/Compose launcher in
  `android/astra-launcher`, phone app in `android/astra-link`, repair app in
  `android/astra-herstel` (Java, Gradle module `:herstel`).
- Build: `.\gradlew.bat :app:assembleDebug`, `:herstel:assembleDebug` (JDK 17).
- **Every push to `main` publishes a public, stable GitHub release** (`v1.0.<count+200>`)
  that every unit's updater installs. Push only on purpose.
- The working copy **is** `07_Source\Astra` since 2026-12-06 (moved out of
  `Downloads\...\Dashwheel Fork\Astra-main`; script `10_Tools\move_astra_into_project.ps1`,
  `OrchestratorAIs.md` §4c). It builds there and has **uncommitted work** by another agent:
  - phone profiles, rail items, `UnitBarFx.kt`, strings in 12 locales;
  - the Herstel module, with its own push plan in `07_Source/PUSH-HANDOFF_astra_herstel.md`.

  The submodule here pins the last pushed commit, so that work is **not** in this repo
  until it is committed and pushed there.
- **On 2026-12-06 the working copy was mirrored into `07_Source/Astra`'s working tree**
  (sources, `docs/`, `tools/`, the root Gradle files; build outputs, `.gradle`, `.git`
  and `*.apk` skipped). That tree is dirty on purpose: commit and push from there.
- **Developing without the unit:** `tools/emulator/unit.ps1` writes an AVD that is the
  unit (Android 10 / API 29, 768 × 1024 at 160 dpi) and runs the loop — create, boot,
  `install` (Astra + Astra Link + the fake firmware), `logs`, `shot`, `scenario drive`,
  `scenario fyt|qf|mtc|plain`. What the firmware *is* comes over as data rather than code:
  `props` (74), `settings` (413), `layers` (which layer comes over and which cannot),
  `chrome` (the vendor APKs, each with the package manager's own answer) and `factory`
  (the 8888 menu, 47 rows into `qf001-factory.txt`). It pins `ANDROID_SERIAL` to the
  emulator, so the unit on Wi-Fi adb is never overwritten. What it cannot do: Bluetooth,
  the hotspot/AP, the QF binders and the MCU behind them (so the 8888 menu is readable,
  not settable), the SystemUI/overlay work, a rooted app. See `tools/emulator/README.md`
  and `tools/fakeunit/README.md`. The SDK's `system.img` for API 29 had gone missing on
  this PC; it is restored (a spare copy sits next to the Downloads working folder).
- Herstel UI text is Dutch on purpose. Keep `targetSdk 29`.

### 2. Astra SystemUI Motion (LSPosed): `03_LSPosed_Module`

The working copy is `07_Source/custom_bars_only/astra_sysui_motion` (moved out of `Downloads` on
2026-12-06), and it is the canonical one. Copy the source here after every change. Build with
`07_Source/build_tools/build_sysui_motion.py`: the copy next to this file cannot run alone because
it imports `build_qf_framework_rood` from that folder.

- Java 8 source, **no lambdas** (built with javac `-source 8` + d8 against android-29;
  hidden framework classes have stubs in `XPOSED_STUBS` of the build script).
- Build:

  ```
  export JAVA_HOME=<jdk17>; python build_sysui_motion.py
  ```

  Look for `BUILT`. It needs the Android SDK (`build-tools/35.0.0`, `platforms/android-29`)
  and `07_Source/build_tools/build_qf_framework_rood.py`, which provides the signer.
- Deploy:

  ```
  adb install -r AstraSystemUIMotion.apk; adb shell "killall com.qf.navigationbar; killall com.android.systemui"
  ```

  Hooks in `system` (SystemServerFx) need a reboot.
- After a change, also copy the APK into the Herstel assets (both Herstel copies), so a
  repair installs the new one.
- Files:
  - `SystemUIMotionHook`: entry; status bar captions; nav button press.
  - `NavBarFx`: immersive bottom bar, auto-hide, pill, volume visualizer.
  - `ShadeFx` / `QsFx` / `QsWidgets`: QS restyle, open sequence, WiFi/BT toggles, gear.
  - `EdgeBackFx`: Pixel-style back swipe.
  - `SystemServerFx`: fullscreen frames.
  - `VisRenderer` / `VisDrawable` / `SpectrumEngine`: audio-reactive drawing.
  - `LedBatch`: new real-LED diode renderer, not wired in yet.
  - `FxSettings`: the `astra_*` keys.
- Settings (`settings put global ...`):
  - `astra_vis_style` (0 off, 1–5), `astra_vis_top`, `astra_vis_mic`, `astra_vis_demo`
  - `astra_nav_immersive`, `astra_nav_hide_ms`, `astra_fx_motion`
  - `astra_edge_back`, `astra_edge_right` (0 forward, 1 back, 2 off)
  - `astra_nav_resize` (default 1): apps shrink to 768×970 while the bottom bar is up and
    grow to 1024 when it hides. Only the window frames change, so no activity restarts.
    Set it to 0 to go back to the bar floating over the app.
  - `astra_nav_shown`: written by the bar itself at the start of each slide, read by
    `SystemServerFx`. Do not set it by hand, except to test.

### 3. Theme + system patches: `02_Magisk_Modules/custom/qf_red_theme`, `04_Overlays_and_SystemUI`, `07_Source/build_tools`

- Python builders (`build_*.py`): they decompile the stock APKs in
  `06_QF_Project_Config/stock_firmware_pulls/`, patch resources/smali, then rebuild and
  sign them.
- The results go into the Magisk module and `/system/product|vendor/overlay`.
- Layout research notes: `07_Source/build_tools/TOPBAR_NOTES.md`.
- A new firmware means new stock pulls. Re-run the builders against those, never against
  the old pulls.

### 4. Boot scripts: `05_Boot_Scripts/service.d`

- `00_adb.sh`
- `99_auto_adb_rustdesk.sh`
- `99_safe_fullscreen.sh`: fullscreen/immersive settings.
- `98_tp_i2c_fix.sh`: the rear camera fix (Techpoint decoder out of reset).
- `99_astra_quickcontroller.sh`: keeps the QuickController ball on after updates.

All five are the live copies from the unit (pulled 2026-12-06). After changing one on
the unit, run `10_Tools/pull_from_unit.ps1` again.

### Moving to another unit

`10_Tools/restore_to_unit.ps1` (see README). It refuses a different firmware, because
`qf_red_theme` carries system parts built for this one.

### 5. 3D scenes: `08_3D_Scenes`

- The Opel Astra door/seatbelt models and the web modal scene.
- Shown by `com.qf.astra3d` (Astra3DModal) and the patched QF Canbus.
- Builders: `build_astra3d_overlay_apk.py`, `build_canbus_3d_doors.py`.
- `node_modules` is not stored: run `bun install` / `npm install` in `astra-3d-modals`.

### 7. Astra QuickController: `07_Source/astra_quickcontroller`

- Plain Java 8, no Gradle.
- Build: `set JAVA_HOME=<jdk17>; python build.py` writes
  `01_APKs/custom/AstraQuickController.apk`. `python build.py install` also installs and
  starts it.
- Code:
  - `BallService`: the overlay windows. The menu window is added first and the ball second,
    so the ball stays on top and turns into the close button. All motion uses springs on
    the Choreographer.
  - `Actions`: QF `VolumeManager`, brightness ladder, global actions, media keys.
  - `QcAccessibility`: only there for back, home and recents.
  - `pm install -r` drops the ball from `enabled_accessibility_services`, and an app left
    "stopped" gets no BOOT_COMPLETED. `05_Boot_Scripts/service.d/99_astra_quickcontroller.sh`
    puts the service back and starts the ball on every boot.
  - Default ball actions: volume ±, brightness ±, back. Home and recents were dropped
    (2026-12-06; recents is on the bottom bar now). They can still be ticked in settings.
    `Qc.actions()` removes them once from saved prefs (`mig_no_home_recents`).
- Rights (Herstel, `restore_to_unit.ps1` and the app's own "Rechten instellen" button all set
  these): overlay and WRITE_SETTINGS appops, WRITE_SECURE_SETTINGS + RECORD_AUDIO grants,
  deviceidle whitelist, accessibility service.
- After a change, copy the APK into the Herstel assets.

### 6. Open Headunit fork "Auto": `07_Source/open-headunit_fork`

- Our copy of Open Headunit, with changes. The built APK is
  `01_APKs/custom/OpenHeadunit_Fork_Auto.apk` (v4.2.0-alpha1).
- Its keystore is in `private/`. The original source zip is in
  `07_Source/downloaded_originals/`.

## Open work (as of 2026-12-05)

From the user's latest list, **none of these are done yet**:

1. QS WiFi button looks scuffed:
   - glyph too small, dot detached;
   - the Hotspot tile has no circle (a vector icon);
   - BT toggle sometimes does not react.

   Plan:
   - Toggle directly via `WifiManager.setWifiEnabled` / `BluetoothAdapter.enable` from
     SystemUI.
   - Queue taps made while the radio is switching, instead of the current 1.5s
     optimistic revert.
   - Redraw the glyph.
   - Give vector tile icons a circle.
2. ~~Bottom pill white, rising from below the edge~~: **done 2026-12-06**. The pill is
   now a calm white handle without the visualizer.
3. Nav button press: needs a modern feel (soft highlight, ripple, a small red status LED),
   not the radial red glow.
4. LED look for the whole HUD:
   - QS card rims, the bar edges and the volume visualizer as real LED diodes, using
     `LedBatch`;
   - idle comets and twinkles;
   - kick waves.
5. **Done 2026-12-06:**
   - the QS cards, header and gear follow the shade position, instead of their own timer;
   - the shade's bottom edge carries the music seam;
   - the seams got crackle, sparks, a white-hot core and an idle crawl;
   - apps resize with the bottom bar (`astra_nav_resize`).
   - Fixed content margin (`astra_nav_inset`, `SystemServerFx.applyInset`): tried
     2026-12-06 and rejected ("zwarte bar altijd": apps paint their black navigation
     bar colour in the margin). Now **0**; still in the code, switchable live.
   - Show: the bar waits for the picture (~60 ms, at most 200 ms), so the app's parts
     ride on the bar from the first frame instead of catching up.
   - Both slides run in the compositor (`SfMove.java`): the bar's window surface and
     one SurfaceControl layer per app part (children of the freeze window, drawn once)
     get new positions in one SurfaceFlinger transaction per frame; nothing is drawn
     per frame. Reason (atrace): the GPU here needs ~12 ms for the bar alone, so the
     drawn picture ran at ~30 fps and stalled, then jumped ("stopje"). Screen recording
     checked: bar and parts move every frame in step, no stall, no end jump. The window
     is removed before its layers (else the bare picture flashes for a frame). The
     vendor's `SprdViewRootImpl` hides `mSurfaceControl` in its superclass.
     d8 needs `-JXmx256m` in the build script when the PC's commit limit is low.
   - Safe area (`astra_nav_safe=1`, `SafeStrip.java`): rejected by the user ("lelijk, loopt
     achter"), now **off by default** (0). Kept in the code: apps stay 768x970 and a
     TYPE_PHONE strip mirrors the app's bottom edge when the bar is away.
   - Bar hide/show: the app seems to resize together with the bar (`AppFreeze.java`).
     The app layer alone (`DisplayContent.mTaskStackContainers`, no bars/overlays) is
     captured with `SurfaceControl.captureLayers` before and after the real resize, which
     happens unseen behind that picture (a TYPE_PHONE window: above apps, below the ball,
     status bar and bottom bar). Rows are compared: parts that stay (top-anchored), move
     the full bar height (bottom toolbars) or half (centred content) slide there with the
     bar (320 ms ease-in-out). No stretch, no fade; the last frame equals the live app.
     Hide: freeze, resize, wait for the redraw, then bar + parts slide together.
     Show (`showWithFreeze`): the bar moves at once; the picture is taken and put up on
     worker threads and joins mid-slide; on the same screen as the last hide the hide's
     parts run in reverse in step with the bar (`tryPredict`), else the app resizes after
     the landing and the parts catch up (`morph`). Jank fixes, measured with gfxinfo and
     atrace (show: janky frames 10-12 -> 2, 90th pct 23-36 ms -> 9-10 ms):
     - the show picture's window lives on its own UI thread (`AstraFreezeUi`): adding a
       window costs ~25 ms of relayout that stalled the bar's main thread;
     - that window is OPAQUE, so SurfaceFlinger drops the app under it instead of blending
       a full-screen layer (dequeueBuffer stalls of 10-15 ms);
     - the "same screen?" check uses quarter-size captures (`SIG_SCALE`): a full-size
       read-back blocks the shared RenderThread ~20 ms;
     - no hardware layer on the bar during the show slide; `setTouchable(true)` (a full
       bar relayout, ~40 ms) only 40 ms after the landing.
     Test without touching the screen: `am broadcast -a com.astra.fx.BAR --es do show|hide
     -p com.qf.navigationbar`.
   - Unit load (2026-12-06): RAM full (~50 MB free, ~860 MB swap), load 7-10 on 8 cores.
     RustDesk while connected costs ~1.2 cores plus surfaceflinger/system_server work:
     judge smoothness on the car screen, not through RustDesk. QuickController's idle
     ball no longer redraws (was 30 fps / ~20 % CPU forever).
     TXZ voice assistant no longer starts by itself (user's choice, still openable):
     `pm disable com.txznet.smartadapter/.receiver.TXZReceiver`, `pm disable-user
     com.txznet.trace` and `com.txznet.debugtool`. Undo: `pm enable` the same names.
   - The unit's log buffer is only 256 KB: boot logs are gone within minutes. Record with
     `logcat -s AstraFx:V -f /data/local/tmp/astrafx.log` in the background.
   - The bar's back key (`layout_back`) is a Recents key: `RecentsKey.java` swaps the icon
     and calls `IStatusBarService.toggleRecentApps()` (fallback: keyevent 187).

   Still open: the QS ↔ bottom bar broadcast.
6. ~~**Replace Quickball**~~: **done 2026-12-06** as Astra QuickController
   (project 7). Original notes: (`io.github.chayanforyou.quickball`) with a floating ball
   inside Astra Herstel. It is an accessibility service.
   - Actions as now: volume ±, brightness ±, home, recents, back.
   - Movable, white, visualizer-reactive, 60fps.
   - Settings to pick and order actions/icons.
   - Volume on this unit must go through
     `android.qf.os.VolumeManager.getInstance().initVolumeManager(ctx)` →
     `getCurrentVolumeState().setVolumeVal(n)` (media volume 0..~32). That path is
     verified. `AudioManager` and volume key events do **not** change it.
   - Brightness: `Settings.System.SCREEN_BRIGHTNESS`.
   - Afterwards, uninstall Quickball and remove it from
     `enabled_accessibility_services`.
7. Push of the Herstel commit (see `07_Source/PUSH-HANDOFF_astra_herstel.md`): **not
   done**. It publishes a public release: only on the user's explicit go.
8. Rear camera: waiting on the user to clean the RCA plug.
9. The audio visualizer can crash its host process (SIGABRT "pthread_mutex_lock called
   on a destroyed mutex" inside `Visualizer.setCaptureSize`/`release`).
   - Since 2026-12-06 the visualizer is kept alive and released in a safe order, which
     makes the crash rarer.
   - The real fix: capture audio in one separate process (e.g. QuickController) and share
     the bands, so a crash there can't take down SystemUI or the bar.
10. The Herstel changes (section 10 of `herstel.sh` + the new APKs in its assets) are in
    the Astra working copy only. They are not committed or pushed (see the push rules).
