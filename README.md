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
├── tools/                  # Road watch replay & developer utilities
└── docs/                   # Architecture & hardware documentation
```

## Building

```bash
./gradlew :app:assembleGithubDebug :companion:assembleGithubDebug :herstel:assembleDebug
```

The three apps ship together: every GitHub release carries `Astra-<version>.apk`,
`AstraLink.apk` and `AstraHerstel.apk`, and each app's updater ignores the other
two (`UpdateManager.isLauncherApk`, `CompanionUpdate`, `HerstelUpdate`).
