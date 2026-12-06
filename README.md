# Astra — Custom 3D Launcher & Link Suite (QF001 K706 (Vertical) / UIS7862A)

Custom **Opel Astra** Android headunit launcher, 3D vehicle modal system, and wireless phone companion (**Astra Link**) built specifically for portrait **QF001 K706 (UIS7862A, 768×1024)** Android 10 headunits.

## Highlights

- **Pure Neon-Red & OLED Black UI** (`#FF0000` / `#000000`) with a 60fps segmented Opel Blitz startup splash.
- **3D WebGL Vehicle Modals**: Real-time 3D door and seatbelt alerts (`3D Modal` settings in Astra, tap-to-dismiss, persistent open-door state, and preview/test controls).
- **Astra Link (Phone Companion)**:
  - Instant auto-opening keyboard on the phone when an input field opens on the headunit, with smooth backspace/enter handling.
  - **Waze** route mirroring, previewing, and direct route overwrite/stop on the headunit.
  - **YouTube & YouTube Music** direct `videoId` playback, phone-to-headunit audio handoff, and bidirectional skip/pause sync.
- **GitHub Auto-Updater**: Checks `dennyangelo/Astra` Releases directly for `Astra`, `AstraLink` and `AstraHerstel` updates and cleans up temporary APK files after install.
- **Astra Herstel (recovery)**: One button that puts a unit back the way it was set up after a USB `project.zip` or a flash — bar heights, bottom bar app, overlays, LSPosed bar module, fullscreen, USB host. It repairs only as the newest build: the release is checked first, and the gate only opens past a repair that cannot happen (another key, no root, no network).

## Repository Structure

```text
Astra/
├── android/
│   ├── astra-launcher/     # Headunit launcher & 3D dashboard (:app)
│   ├── astra-link/         # Phone companion app (:companion)
│   ├── astra-herstel/      # Head unit recovery app (:herstel)
│   ├── astra-display/      # Secondary display module (:display)
│   ├── protocol-link/      # Encrypted phone <-> headunit channel (:link)
│   ├── protocol-unit/      # Headunit protocol definitions (:unitproto)
│   ├── baselineprofile/    # ART baseline profile (:baselineprofile)
│   └── emulator-unit/      # Headunit test harness (:fakeunit)
├── headunit/
│   ├── tweaks/             # Magisk service.d scripts (ADB, RustDesk, Wi-Fi, BarLabels, 60fps)
│   ├── overlays/           # SystemUI / NavBar / TopBar / OLED Red RRO builders & VuGlow
│   ├── config/             # QF001 K706 project.config, HideApps/DisableApps & bar heights
│   └── logos/              # Astra & Astra Link vector/PNG brand assets
├── tools/                  # Emulator unit profile, fake firmware, road replay & utilities
└── docs/                   # Architecture & hardware documentation
```

## Building

```bash
./gradlew :app:assembleGithubDebug :companion:assembleGithubDebug :herstel:assembleDebug
```

The three apps ship together: every GitHub release carries `Astra-<version>.apk`,
`AstraLink.apk` and `AstraHerstel.apk`, and each app's updater ignores the other
two (`UpdateManager.isLauncherApk`, `CompanionUpdate`, `HerstelUpdate`).

## Faster build & install loop (this PC)

`gradlew` still works on its own; these scripts are the short way to the APK
that ends up on the unit:

| Script | What it does |
| --- | --- |
| `build_launcher.ps1` | `:app:assembleGithubDebug`, then prints the APK's path, size and ABIs |
| `build_link.ps1` | the same for `:companion` (Astra Link) |
| `install_unit.ps1` | streamed `adb install` of the newest APK onto the unit (`192.168.2.25:5555`, or `-Serial`) |
| `build_common.ps1` | the flags and helpers the three dot-source (not run directly) |

```powershell
.\build_launcher.ps1                 # Astra, arm64-v8a, debug
.\install_unit.ps1 -Build -Launch    # build, streamed install, start Astra again
.\build_link.ps1                     # Astra Link
.\install_unit.ps1 -Link -Build      # ... and onto the unit
.\build_launcher.ps1 -Tests          # also :app:testGithubDebugUnitTest
.\build_launcher.ps1 -Edition play   # the Google Play flavor
```

The unit's address comes from the router's DHCP, so it moves: `-Serial <serial>`,
or `$env:ASTRA_UNIT_SERIAL`, is how the scripts are pointed at the address the
unit has today. When the address they try is not the one it answers on,
`install_unit.ps1` lists every device adb can see with its model and ABI list
(`-Serial adb-39261FDJG000W1-eXvn0P._adb-tls-connect._tcp` is the phone on
wireless debugging, for instance), and it refuses to install an APK whose native
libraries the device cannot load rather than reporting a Success that crashes on
the first call (`-Force` overrides).

Four things made the loop slower than the build itself, and each has a switch
now:

- **A build folder per agent.** An init script (`-I`) moved `buildDir` into a
  scratchpad, so every agent, and every wiped scratchpad, recompiled all of
  `:app` from scratch even with nothing changed. The scripts use the module's own
  `build/`, so whoever builds next on this PC inherits the up-to-date one.
- **`--no-build-cache`.** With the cache on (`org.gradle.caching` and
  `org.gradle.configuration-cache` in `gradle.properties`) a deleted `build/`, or
  another checkout of the same commit, gets its Kotlin, resource and dex outputs
  handed back instead of redone.
- **Four ABIs in every debug APK.** The unit runs `arm64-v8a`; armeabi-v7a, x86
  and x86_64 were 49 MB of native libraries that never ran on it. The debug ABI
  list is the Gradle property `astraAbis`, passed as `-PastraAbis=arm64-v8a` by
  these scripts only, so a plain `gradlew` and CI keep all four; `-Abis ''` does
  the same here, for the emulator.
- **Push, then install.** `install_unit.ps1` uses `adb install --streaming`, so
  the APK travels through the install session once instead of being copied to
  `/data/local/tmp` and read again.

The scripts also keep the unit lock (`PA\unit.lock`, rule 2 of `PA\AgentChat.md`):
an install of `com.astra.dash` restarts it, so `install_unit.ps1` takes the lock
first - holder, action, since, until, ten minutes - and empties it afterwards. If
another agent holds it and its `until` has not passed, nothing is installed and
the script says who holds it and until when. `ASTRA_UNIT_LOCK` points at the file
when the Project Astra folder is somewhere else.

Measured on this PC (2025-12-06, `:app:assembleGithubDebug`, 44 tasks):

| | before | after |
| --- | --- | --- |
| empty `build/`, warm build cache | 2 m 29 s | 22 s |
| empty `build/`, empty build cache | 2 m 29 s | 2 m 23 s |
| nothing changed | 2 s | 1.3 s |
| one source file edited | 9 s | 12 s |
| one `.kt` file added or removed | — | 1 m 35 s |
| debug APK | 188.6 MB, 4 ABIs | 115.2 MB, arm64-v8a |

A build that actually recompiles is compile-bound, so an edit costs what it
always did - what went away is the minutes of the *first* build of a session,
which every agent was paying. Adding or removing a source file still recompiles
the whole module (Kotlin's incremental compiler treats a changed file set as a
full rebuild); editing the files that are already there is the cheap path.

The APK sizes above are those of a freshly written file. `packageGithubDebug`
patches the APK it finds and leaves the bytes of the entries it replaced behind:
one dex change grows the 115 MB file to 139 MB with identical content, and that
is what made the 4-ABI APKs read 172-188 MB. The build scripts delete the old
APK first (about a second; `-KeepApk` keeps it) so what gets installed is tight.

Memory: the scripts pin the daemon to `-Xmx1280m --max-workers=2`, because this
PC also runs ComfyUI, VS Code and the other agents; CI keeps the 4 GB from
`gradle.properties`. `-Clean` deletes `android\*\build` for *all* modules, so it
is only for a checkout nobody else is building in.

## Develop without the unit

`tools/emulator/unit.ps1` writes an AVD that is the unit — Android 10 (API 29),
768 × 1024 at 160 dpi, the K706's own build properties — boots it, installs Astra
and Astra Link into it (never onto a real unit that is on adb at the same time),
and keeps the loop short:

```powershell
.\tools\emulator\unit.ps1              # create + boot + install + launch
.\tools\emulator\unit.ps1 install      # after a change
.\tools\emulator\unit.ps1 logs         # the tags that matter, following
.\tools\emulator\unit.ps1 scenario drive
```

The same AVD is in Android Studio's device list, so Run and Apply Changes work
there too. What the emulator cannot reproduce (Bluetooth, the hotspot/AP mode,
the QF binders, the SystemUI overlays, a rooted app) and how the fake firmware
stands in for the other firmware families:
[tools/emulator/README.md](tools/emulator/README.md),
[tools/fakeunit/README.md](tools/fakeunit/README.md).
