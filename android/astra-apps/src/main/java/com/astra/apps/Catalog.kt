package com.astra.apps

/** What Astra Apps advises for an app. */
enum class Verdict(val label: String) {
    /** The unit needs it to start, drive, show or be repaired: the switch is locked. */
    PROTECTED("Needed"),
    /** It does something you most likely use: switching it off asks first. */
    KEEP("Keep"),
    /** Only needed if you use what it does. */
    OPTIONAL("Optional"),
    /** Factory or test software that a car does not need. */
    BLOAT("Bloat"),
    /** Not in the catalogue: measure it before you decide. */
    UNKNOWN("Unknown"),
}

class Known(val what: String, val verdict: Verdict)

/**
 * Every app found on the QF K706 (UIS7862, Android 10) with Astra, and what it is. Overlays and
 * other apps that never run are recognised by their name ([lookup]).
 */
object Catalog {
    private fun p(what: String) = Known(what, Verdict.PROTECTED)
    private fun k(what: String) = Known(what, Verdict.KEEP)
    private fun o(what: String) = Known(what, Verdict.OPTIONAL)
    private fun b(what: String) = Known(what, Verdict.BLOAT)

    private val known: Map<String, Known> = mapOf(
        // ---- Android itself
        "android" to p("Android itself."),
        "com.android.systemui" to p("The status bar, navigation bar and quick settings."),
        "com.android.settings" to p("Android settings."),
        "com.android.phone" to p("Phone and mobile data service."),
        "com.android.shell" to p("The shell Astra, adb and the repair app work through."),
        "com.android.packageinstaller" to p("Installs and updates apps (Astra updates through it)."),
        "com.android.permissioncontroller" to p("Asks and keeps app permissions."),
        "com.android.bluetooth" to p("Bluetooth: your phone, calls and music."),
        "com.android.externalstorage" to p("Access to internal storage and USB sticks."),
        "com.android.inputdevices" to p("Keyboard layouts for input devices."),
        "com.android.location.fused" to p("Combines GPS and network location: navigation needs it."),
        "com.android.server.telecom" to p("Call handling (hands-free calling)."),
        "com.android.keychain" to p("Certificates for Wi-Fi and secure connections."),
        "com.android.certinstaller" to k("Installs certificates."),
        "com.android.modulemetadata" to p("Android module information."),
        "android.ext.services" to p("Core Android services (notifications ranking, autofill)."),
        "com.google.android.ext.shared" to p("Shared library for Google apps."),
        "com.android.networkstack" to p("Wi-Fi and mobile network connections."),
        "com.android.networkstack.permissionconfig" to p("Network permissions."),
        "com.android.mtp" to k("Transfers files over USB to a computer."),
        "com.android.statementservice" to k("Opens links in the right app."),
        "com.android.companiondevicemanager" to k("Pairs companion devices (Astra Link on your phone)."),
        "com.android.documentsui" to k("The file picker apps open files with."),
        "com.android.sprd.telephony.server" to p("Unisoc telephony service."),
        "com.android.carrierconfig" to k("Mobile carrier settings."),
        "com.android.cellbroadcastreceiver" to k("Emergency alerts (NL-Alert)."),
        "com.android.captiveportallogin" to k("Log-in page of public Wi-Fi."),
        "com.android.vpndialogs" to k("VPN prompts."),
        "com.android.storagemanager" to o("Frees storage space."),
        "com.android.calculator2" to o("Calculator. Does not run until opened."),
        "com.android.chrome" to o("Chrome browser."),
        "com.android.dreams.basic" to b("Screen saver (colours). A head unit has no use for it."),
        "com.android.fmradio.ext" to o("Android's own FM radio (the unit's radio app is separate)."),
        "com.android.stk" to o("SIM card menu."),
        "com.android.traceur" to b("System tracing for developers."),
        "com.android.wallpaper.livepicker" to o("Live wallpaper picker."),
        "com.android.wallpaperbackup" to o("Backs up the wallpaper."),
        "com.android.wallpapercropper" to o("Crops wallpapers."),
        "com.android.dynsystem" to b("Dynamic system updates (developer images)."),
        "com.android.printservice.recommendation" to b("Printing."),
        "com.android.bookmarkprovider" to b("Browser bookmarks."),
        "com.android.providers.partnerbookmarks" to b("Bookmarks from the manufacturer."),
        "com.android.htmlviewer" to o("Shows HTML files (licences)."),
        "com.android.emergency" to o("Emergency information screen."),
        "com.android.calllogbackup" to o("Backs up the call log."),
        "com.android.backupconfirm" to o("Backup confirmation."),
        "com.android.sharedstoragebackup" to o("Backs up shared storage."),
        "com.android.localtransport" to o("Local backup transport."),
        "com.android.cts.ctsshim" to o("Compatibility placeholder. Never runs."),
        "com.android.cts.priv.ctsshim" to o("Compatibility placeholder. Never runs."),
        "com.android.hotspot2" to o("Passpoint Wi-Fi (automatic hotspot log-in)."),
        "com.android.managedprovisioning" to b("Sets up work profiles (company phones)."),
        "com.android.ons" to o("Opportunistic network switching (mobile data)."),
        "com.android.proxyhandler" to o("Proxy auto-configuration."),
        "com.android.settings.intelligence" to o("Search inside Android settings."),
        "com.android.simappdialog" to o("SIM app prompts."),
        "com.android.smspush" to o("WAP push messages."),
        "com.android.carrierdefaultapp" to o("Carrier messages (no data, captive portal)."),
        "com.android.modemnotifier" to o("Modem notifications."),
        "com.android.bluetoothmidiservice" to b("Bluetooth MIDI instruments."),
        "com.android.inputmethod.latin" to o("Android's own keyboard (Gboard is the one in use)."),
        "com.android.launcher.horizon" to p("The factory launcher: the fallback home screen if Astra cannot start. Keep it."),
        "com.android.overlay.nativelauncherconfig" to k("Launcher configuration overlay."),
        // ---- Google
        "com.google.android.gms" to p("Google Play services: maps, location, sign-in, push messages."),
        "com.google.android.gsf" to p("Google services framework."),
        "com.google.android.webview" to p("WebView: Astra Drive (the 3D navigation) runs in it."),
        "com.google.android.tts" to k("Google speech: Astra's spoken directions and alerts use it."),
        "com.android.vending" to k("Play Store: app updates. Uses memory in the background; can go if you install apps another way."),
        "com.google.android.apps.restore" to b("Restores a phone from a backup at first setup."),
        "com.google.android.setupwizard" to o("First-start setup. Done once; switching it off is usually fine."),
        "com.google.android.partnersetup" to b("Manufacturer setup for Google apps."),
        "com.google.android.onetimeinitializer" to b("One-time setup at first start."),
        "com.google.android.configupdater" to o("Updates security lists (certificate pins)."),
        "com.google.android.gms.location.history" to o("Google location history."),
        "com.google.android.googlequicksearchbox" to o("The Google app and Assistant (two processes, ~120 MB). Off if you do not use 'Hey Google'."),
        "com.google.android.ims" to b("Google VoLTE calling: a head unit does not make mobile calls."),
        "com.google.android.projection.gearhead" to b("Android Auto for phones. The unit is the screen; Headunit Revived receives Android Auto."),
        "com.google.android.syncadapters.calendar" to o("Syncs Google calendar."),
        "com.google.android.syncadapters.contacts" to o("Syncs Google contacts."),
        "com.google.android.overlay.gmsconfig" to k("Google configuration overlay."),
        "com.google.android.apps.maps" to o("Google Maps."),
        "com.google.android.apps.youtube.music" to o("YouTube Music (the biggest app in memory when it runs)."),
        "com.google.android.youtube" to o("YouTube."),
        "com.google.android.contactkeys" to b("Contact key verification (end-to-end encryption checks)."),
        "com.google.android.inputmethod.latin" to p("Gboard: the keyboard in use."),
        "com.google.android.verifier" to o("Play Protect app verification."),
        // ---- QF (the unit's manufacturer)
        "com.qf.framework" to p("The unit's own framework: keys, power, display, the car."),
        "com.qf.vehicle" to p("The car app: reads the CAN box (doors, lights, speed, steering) for Astra."),
        "com.qf.navigationbar" to p("The unit's bottom bar."),
        "com.qf.backcar" to p("Reverse camera: shows the camera when you reverse."),
        "com.qf.carsettings" to p("The unit's settings (car type, CAN box, screen, sound)."),
        "com.qf.commonfunc" to p("Common functions of the unit (keys, volume, source switching)."),
        "com.qf.bluetooth" to p("Bluetooth phone and music of the unit."),
        "com.qf.Authorize" to p("Licence check of the unit. Without it the unit may refuse to start."),
        "com.sjs.activatesdk" to p("Activation of the unit. Without it the unit may lock."),
        "com.qf.theme" to k("Themes of the unit."),
        "com.qf.soundeffect" to k("Sound settings: equaliser, balance, DSP."),
        "com.qf.keystudy" to k("Steering wheel buttons (learned keys)."),
        "com.qf.panelkeystudy" to k("Panel buttons (learned keys)."),
        "com.qf.remotekeystudy" to k("Remote control keys."),
        "com.qf.fancontrol" to k("The unit's cooling fan. Keep: the unit runs hot without it."),
        "com.qf.ai.bridge" to o("The unit's AI/voice bridge."),
        "com.qf.astra3d" to o("Old Astra 3D scene (already off)."),
        "com.qf.beidougps" to o("Satellite (Beidou/GPS) status tool."),
        "com.qf.calibrate" to o("Touch screen calibration."),
        "com.qf.imagebrowser" to b("The unit's photo viewer."),
        "com.qf.musicplayer" to o("The unit's music player (USB music)."),
        "com.qf.videoplayer" to b("The unit's video player."),
        "com.qf.weather2" to b("The unit's weather app."),
        "com.qf.manual" to b("The unit's manual."),
        "com.qf.packageupgrade" to o("The unit's firmware/app updater."),
        "com.qf.test" to b("Factory test app."),
        "com.qf.barlabels" to p("Astra bar labels (an accessibility service of Astra)."),
        // ---- Unisoc / Spreadtrum (the chip)
        "com.spreadtrum.sgps" to p("GPS chip service: navigation needs it."),
        "com.spreadtrum.proxy.nfwlocation" to p("Location proxy of the GPS chip."),
        "com.spreadtrum.ims" to b("Unisoc VoLTE calling."),
        "com.spreadtrum.vce" to o("Voice call enhancement."),
        "com.sprd.engineermode" to k("Engineering menu of the chip (useful for repairs)."),
        "com.sprd.validationtools" to b("Factory validation tests."),
        "com.sprd.autoslt" to b("Factory system-level tests."),
        "com.sprd.logmanager" to o("System logging (ylog). Costs some CPU and storage writes."),
        "com.sprd.fileexplorer" to o("File manager."),
        "com.sprd.firewall" to o("Call/SMS blocker."),
        "com.sprd.omacp" to b("Carrier configuration by SMS (OMA CP)."),
        "com.sprd.dm.mbselfreg" to b("Device self-registration for Chinese carriers."),
        "com.sprd.systemupdate" to o("Chip vendor system updates."),
        "com.sprd.uasetting" to b("Browser user-agent setting."),
        "com.sprd.uplmnsettings" to b("SIM network list settings."),
        "com.sprd.cameraipcontrol" to o("Camera interface control."),
        "com.sprd.powersavemodelauncher" to b("Power-saving launcher (already off)."),
        "addon.sprd.downloadprovider" to k("Download service add-on."),
        "com.unisoc.aicore.uscaiengine" to b("Unisoc AI engine."),
        "com.unisoc.launcher.customization" to o("Launcher customisation."),
        "com.unisoc.storageclearmanager" to o("Storage cleaner."),
        // ---- other factory software
        "carnetos.usbmedia" to o("Plays media from USB sticks."),
        "com.adobe.reader" to b("Adobe Acrobat Reader."),
        "com.example.lenovo.dramtest" to b("Factory memory (DRAM) test."),
        "com.chartcross.gpstest" to o("GPS Test: shows the satellites. A tool, not needed for navigation."),
        "com.fvsm.camera" to o("The unit's camera app (dash or front camera). Runs all the time (~15% CPU). Off if you do not use it; check your reverse camera after."),
        "com.st.carkit360camera" to o("360° camera. Off if your car has no 360 cameras."),
        "com.zjinnova.zlink" to o("ZLink: wireless CarPlay / Android Auto. Off if you do not use it."),
        "com.txznet.txz" to b("TXZ voice assistant (Chinese)."),
        "com.txznet.aipal" to b("TXZ assistant add-on."),
        "com.txznet.smartadapter" to b("TXZ adapter."),
        "com.txznet.trace" to b("TXZ tracing (already off)."),
        "com.txznet.debugtool" to b("TXZ debug tool (already off)."),
        "com.txz.radio" to o("The unit's radio app."),
        "com.autonavi.amapauto" to b("AutoNavi (Amap) navigation: works in China only."),
        "com.dede.android_eggs" to b("Android Easter eggs."),
        "mark.fakedevicetest2" to b("Test app."),
        "com.syt.tmps" to k("Tyre pressure monitor."),
        // ---- Astra and your own tools
        "com.astra.dash" to p("Astra."),
        "com.astra.apps" to p("This app."),
        "com.astra.herstel" to p("Astra Herstel: repairs the unit. Keep it."),
        "com.astra.quickcontroller" to p("Astra quick controller (accessibility service)."),
        "com.astra.systemui.motion" to p("Astra's smooth system animations."),
        "com.openauto.dash" to o("The old Astra build (already off)."),
        "com.topjohnwu.magisk" to p("Magisk: root. Astra, LSPosed and this app need it."),
        "org.lsposed.manager" to p("LSPosed: Astra's system modules run in it."),
        "com.ceco.q.gravitybox" to k("GravityBox (LSPosed module)."),
        "ru.bluecat.android.xposed.mods.appsettings" to k("App Settings (LSPosed module)."),
        "com.andrerinas.headunitrevived" to k("Headunit Revived: Android Auto from your phone."),
        "com.carriez.flutter_hbb" to k("RustDesk remote control."),
        "com.arlosoft.macrodroid" to o("MacroDroid automations."),
        "com.waze" to o("Waze."),
        "com.here.app.maps" to o("HERE WeGo maps."),
        "com.spotify.music" to o("Spotify."),
        "com.llsl.viper4android" to o("Viper4Android sound."),
        "com.radiorubka.wdsp" to o("DSP radio tool."),
        "com.termoneplus" to o("Terminal."),
        "com.zacharee1.systemuituner" to o("SystemUI Tuner."),
        "de.dertyp7214.rboardpatcher" to o("Rboard keyboard patcher."),
        "de.dertyp7214.rboardthememanager" to o("Rboard keyboard themes."),
        "nl.hizpo.backcamtest" to o("Reverse camera test app."),
        "nl.hizpo.frontcamtest" to o("Front camera test app."),
        "org.localsend.localsend_app" to o("LocalSend file sharing."),
        "org.prowl.torque" to o("Torque (OBD car data)."),
        "projekt.substratum.lite" to o("Substratum themes."),
    )

    fun lookup(pkg: String): Known {
        known[pkg]?.let { return it }
        return when {
            // overlays change how something looks and never run: nothing to gain by switching them off
            pkg.startsWith("com.android.theme.") || pkg.startsWith("com.android.internal.") || pkg.startsWith("android.overlay.") ||
                pkg.contains(".overlay") ->
                Known("An overlay: it changes how something looks and never runs itself. Switching it off saves nothing.", Verdict.KEEP)
            pkg.startsWith("com.android.providers.") -> Known("Android data provider (settings, contacts, media, downloads).", Verdict.PROTECTED)
            pkg.startsWith("com.qf.") -> Known("Software of the unit's manufacturer (QF). Measure it before switching it off.", Verdict.UNKNOWN)
            else -> Known("Not in the catalogue. Measure it to see what it costs.", Verdict.UNKNOWN)
        }
    }
}
