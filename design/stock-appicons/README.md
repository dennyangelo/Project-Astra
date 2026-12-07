# Stock app icons

The original launcher icons of the apps in the app drawer, as the apps themselves ship them
(taken from the APKs on the Astra emulator, which runs the head unit's app set), 7 December 2026.

- **SVG** where the app's icon is a vector drawable (converted 1:1 from Android's vector XML).
- **PNG / WebP** where the icon is a bitmap: as shipped at the largest density, or, for an
  adaptive icon made of bitmap layers, its layers rendered at 432 px with the round launcher mask.
- `icons.json` lists every app with its label, file and how the icon was made.

| App | Package | File | How |
|---|---|---|---|
| Chrome | `com.android.chrome` | `com.android.chrome.png` | bitmap layers (adaptive icon), rendered with the round mask |
| Contacts | `com.android.contacts` | `com.android.contacts.png` | bitmap as shipped |
| Phone | `com.android.dialer` | `com.android.dialer.png` | bitmap as shipped |
| Files | `com.android.documentsui` | `com.android.documentsui.png` | bitmap layers (adaptive icon), rendered with the round mask |
| Settings | `com.android.settings` | `com.android.settings.png` | bitmap layers (adaptive icon), rendered with the round mask |
| Astra | `com.astra.dash` | `com.astra.dash.svg` | vector |
| Astra Link | `com.astra.dash.companion` | `com.astra.dash.companion.png` | bitmap layers (adaptive icon), rendered with the round mask |
| Aurora Store | `com.aurora.store` | `com.aurora.store.svg` | vector |
| Drive | `com.google.android.apps.docs` | `com.google.android.apps.docs.png` | bitmap as shipped |
| Maps | `com.google.android.apps.maps` | `com.google.android.apps.maps.png` | bitmap as shipped |
| Messages | `com.google.android.apps.messaging` | `com.google.android.apps.messaging.png` | bitmap layers (adaptive icon), rendered with the round mask |
| Photos | `com.google.android.apps.photos` | `com.google.android.apps.photos.png` | bitmap layers (adaptive icon), rendered with the round mask |
| Wallpapers | `com.google.android.apps.wallpaper` | `com.google.android.apps.wallpaper.png` | bitmap as shipped |
| YouTube Music | `com.google.android.apps.youtube.music` | `com.google.android.apps.youtube.music.png` | bitmap layers (adaptive icon), rendered with the round mask |
| Calendar | `com.google.android.calendar` | `com.google.android.calendar.png` | bitmap as shipped |
| Clock | `com.google.android.deskclock` | `com.google.android.deskclock.png` | bitmap layers (adaptive icon), rendered with the round mask |
| Gmail | `com.google.android.gm` | `com.google.android.gm.png` | bitmap layers (adaptive icon), rendered with the round mask |
| Google | `com.google.android.googlequicksearchbox` | `com.google.android.googlequicksearchbox.png` | bitmap layers (adaptive icon), rendered with the round mask |
| Google Play Music | `com.google.android.music` | `com.google.android.music.png` | bitmap layers (adaptive icon), rendered with the round mask |
| Google Play Movies | `com.google.android.videos` | `com.google.android.videos.png` | bitmap layers (adaptive icon), rendered with the round mask |
| YouTube | `com.google.android.youtube` | `com.google.android.youtube.png` | bitmap layers (adaptive icon), rendered with the round mask |
| Bar Labels | `com.qf.barlabels` | — | no icon in the app (shows the system default) |
| Magisk | `com.topjohnwu.magisk` | `com.topjohnwu.magisk.svg` | vector |
