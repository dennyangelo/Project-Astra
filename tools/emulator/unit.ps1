<#
.SYNOPSIS
    The QF001 K706 head unit as an emulator, and the loop to work on Astra in it.

.DESCRIPTION
    One command for the whole loop: create the AVD once, boot it, build and
    install Astra, Astra Link and the fake firmware, and leave it running as
    the unit (Android 10, 768x1024, 160 dpi).

        .\tools\emulator\unit.ps1              # create + boot + install + launch
        .\tools\emulator\unit.ps1 install      # after a code change: build + install + relaunch
        .\tools\emulator\unit.ps1 logs         # the tags that matter, following
        .\tools\emulator\unit.ps1 props        # the unit's own QF001 properties (qf001-props.txt)
        .\tools\emulator\unit.ps1 settings     # the unit's own Settings rows (qf001-settings.txt)
        .\tools\emulator\unit.ps1 scenario qf001   # the QF family + those properties + settings
        .\tools\emulator\unit.ps1 layers      # what comes over from the unit and what cannot, layer by layer
        .\tools\emulator\unit.ps1 chrome      # the unit's own bars, panels and menus, tried on the AVD
        .\tools\emulator\unit.ps1 factory     # the 8888 menu, row for row, off the unit (qf001-factory.txt)
        .\tools\emulator\unit.ps1 magisk       # the unit's own Magisk app in the AVD (icon only)

    See README.md next to this script for what the emulator does and does not
    reproduce, and how to make Android Studio use the same AVD.

.PARAMETER Action
    run (default), create, boot, install, launch, logs, scenario, props, settings,
    layers, chrome, factory, magisk, stop, wipe, shot, status, help.

.PARAMETER Avd
    The AVD name. The default is the K706 profile this script writes.

.PARAMETER Cold
    Boot from a cold start instead of the snapshot (slower, clean state).

.PARAMETER Headless
    No emulator window (still installable and screenshottable).

.PARAMETER WipeData
    Wipe the AVD's data partition when booting.

.PARAMETER Fake
    Also build and install the fake FYT firmware (:fakeunit, installed as
    com.syu.ms). It changes what the app detects, so it is opt-in: see
    tools/fakeunit/README.md.

.PARAMETER Memory
    MB of RAM for the guest (default 3072). The AVD asks for 4 GB, like the
    unit, but the emulator refuses to start when the PC's commit charge is
    low; 2048 gets it going on a busy machine.

.PARAMETER TakeHome
    Make Astra the HOME app of the emulator (as it is on the unit).

.PARAMETER Tags
    logcat tags for the logs verb.

.PARAMETER Apk
    For the magisk verb: an APK to install instead of pulling the unit's own
    manager app off the unit.

.PARAMETER From
    For the chrome verb: the folder that holds custom_bars_only/, default_launcher/
    and the rest of the pulled firmware, i.e. the one above "Dashwheel Fork".
    Default: four levels above this script.

.PARAMETER Save
    For the factory verb: read the menu off the unit again and rewrite
    qf001-factory.txt with it (the header stays, the rows are replaced).
#>
[CmdletBinding()]
param(
    [Parameter(Position = 0)]
    [ValidateSet('run', 'create', 'boot', 'install', 'launch', 'logs', 'scenario', 'props', 'settings', 'layers', 'chrome', 'factory', 'magisk', 'stop', 'wipe', 'shot', 'status', 'help')]
    [string]$Action = 'run',

    [string]$Avd = 'Astra_QF001_K706',
    [string]$Serial,
    [switch]$Cold,
    [switch]$Headless,
    [switch]$WipeData,
    [switch]$Fake,
    [int]$Memory = 3072,
    [switch]$TakeHome,
    [switch]$Force,
    [switch]$Save,
    [Parameter(Position = 1)]
    [string]$Scenario = 'drive',
    [string]$Tags = 'Astra PhoneGps PhoneLink LinkSession CarGps UnitPlatform FakeFirmware FakeToolkit FakePush FytToolkit FytCanbus',
    [string]$App = 'com.astra.dash',
    [string]$Apk,
    [string]$From,
    [double]$Lat = 52.0907,
    [double]$Lng = 5.1214,
    [int]$Seconds = 60
)

$ErrorActionPreference = 'Stop'

# The panel the unit has, and the Android it runs (11_Unit_Snapshot/props.txt).
$UnitWidth = 768
$UnitHeight = 1024
$UnitDensity = 160
$ImageDir = 'system-images\android-29\google_apis\x86_64'

# ---------------------------------------------------------------- the SDK

function Get-Sdk {
    $candidates = @(
        $env:ANDROID_SDK_ROOT,
        $env:ANDROID_HOME,
        (Join-Path $env:LOCALAPPDATA 'Android\Sdk')
    ) | Where-Object { $_ -and (Test-Path (Join-Path $_ 'platform-tools\adb.exe')) }
    $sdk = $candidates | Select-Object -First 1
    if (-not $sdk) {
        throw 'No Android SDK with platform-tools found. Set ANDROID_SDK_ROOT (Android Studio: Settings -> Languages & Frameworks -> Android SDK).'
    }
    $script:Sdk = $sdk
    $script:Adb = Join-Path $sdk 'platform-tools\adb.exe'
    $script:Emulator = Join-Path $sdk 'emulator\emulator.exe'
    if (-not (Test-Path $script:Emulator)) {
        throw "No emulator in $sdk\emulator. Install it with the SDK Manager (SDK Tools -> Android Emulator)."
    }
    if (-not (Test-Path (Join-Path $sdk $ImageDir))) {
        throw "The Android 10 image is missing. Install 'system-images;android-29;google_apis;x86_64' with the SDK Manager."
    }
}

function Invoke-Adb {
    param([Parameter(ValueFromRemainingArguments = $true)][string[]]$Arguments)
    $target = @()
    if ($script:DeviceSerial) { $target = @('-s', $script:DeviceSerial) }
    & $script:Adb @target @Arguments
}

function Get-EmulatorSerial {
    # The emulator -Serial names, else the first one that is running.
    if ($Serial) { return $Serial }
    $lines = & $script:Adb devices | Select-String -Pattern '^(emulator-\d+)\s+device'
    if ($lines) { return ($lines | Select-Object -First 1).Matches[0].Groups[1].Value }
    return $null
}

function Test-Booted {
    param([string]$Device)
    $state = (& $script:Adb -s $Device shell getprop sys.boot_completed 2>$null) -join ''
    return ($state.Trim() -eq '1')
}

function Wait-Boot {
    param([string]$Device, [int]$TimeoutSeconds = 240)
    $deadline = (Get-Date).AddSeconds($TimeoutSeconds)
    while ((Get-Date) -lt $deadline) {
        if (Test-Booted $Device) {
            # The launcher and the settings provider are up a moment later.
            Start-Sleep -Seconds 2
            return
        }
        Start-Sleep -Milliseconds 1500
    }
    throw "The emulator did not finish booting in $TimeoutSeconds s. Its log is in $env:USERPROFILE\.android\avd\$Avd.avd\."
}

# ---------------------------------------------------------------- the AVD

function New-UnitAvd {
    param([switch]$Recreate)
    $avdHome = Join-Path $env:USERPROFILE '.android\avd'
    $dir = Join-Path $avdHome "$Avd.avd"
    $ini = Join-Path $avdHome "$Avd.ini"
    if ((Test-Path $dir) -and -not $Recreate) {
        Write-Host "AVD '$Avd' is there. Recreate it with -Force (wipes its data)." -ForegroundColor DarkGray
        return
    }
    if (-not (Test-Path $avdHome)) { New-Item -ItemType Directory -Path $avdHome | Out-Null }

    # The profile is the unit's panel, not a phone's: 768x1024 at 160 dpi is
    # 768x1024 dp, which is what the dashboard lays out for.
    $config = @(
        "AvdId=$Avd"
        'PlayStore.enabled=false'
        'abi.type=x86_64'
        "avd.ini.displayname=$Avd (QF001 K706)"
        'avd.ini.encoding=UTF-8'
        'disk.dataPartition.size=8G'
        'fastboot.forceChosenSnapshotBoot=no'
        'fastboot.forceColdBoot=no'
        'fastboot.forceFastBoot=yes'
        'hw.accelerometer=no'
        'hw.arc=false'
        'hw.audioInput=no'
        'hw.audioOutput=yes'
        'hw.battery=yes'
        'hw.camera.back=none'
        'hw.camera.front=none'
        'hw.cpu.arch=x86_64'
        'hw.cpu.ncore=4'
        'hw.dPad=no'
        'hw.device.manufacturer=ROCO'
        'hw.device.name=QF001 K706'
        'hw.gps=yes'
        'hw.gpu.enabled=yes'
        'hw.gpu.mode=host'
        'hw.gyroscope=no'
        'hw.initialOrientation=portrait'
        'hw.keyboard=yes'
        "hw.lcd.density=$UnitDensity"
        "hw.lcd.height=$UnitHeight"
        "hw.lcd.width=$UnitWidth"
        'hw.mainKeys=no'
        'hw.ramSize=4096'
        'hw.sdCard=yes'
        'hw.sensors.light=yes'
        'hw.sensors.magnetic_field=yes'
        'hw.sensors.orientation=yes'
        'hw.sensors.pressure=yes'
        'hw.sensors.proximity=no'
        'hw.trackBall=no'
        "image.sysdir.1=$ImageDir\"
        'runtime.network.latency=none'
        'runtime.network.speed=full'
        'sdcard.size=1G'
        'showDeviceFrame=no'
        'skin.dynamic=yes'
        'tag.display=Google APIs'
        'tag.displaynames=Google APIs'
        'tag.id=google_apis'
        'tag.ids=google_apis'
        'target=android-29'
        'vm.heapSize=256'
    ) -join "`r`n"
    if (Test-Path $dir) { Remove-Item -Recurse -Force $dir }
    New-Item -ItemType Directory -Path $dir | Out-Null
    Set-Content -Path (Join-Path $dir 'config.ini') -Value $config -Encoding ascii
    Set-Content -Path $ini -Value @(
        'avd.ini.encoding=UTF-8'
        "path=$dir"
        "path.rel=avd\$Avd.avd"
        'target=android-29'
    ) -Encoding ascii
    Write-Host "AVD '$Avd': $UnitWidth x $UnitHeight at $UnitDensity dpi, Android 10 (API 29)." -ForegroundColor Green
}

# What the unit runs. The emulator deliberately keeps its own identity: the
# dashboard recognises an AVD from Build.FINGERPRINT/MODEL/PRODUCT/HARDWARE
# (`isEmulator` in DashComponents.kt) and skips the MapLibre map there, which
# crashes on the software renderer. Faking ro.product.model would break that.

function Start-UnitEmulator {
    param([switch]$Wipe)
    $running = Get-EmulatorSerial
    if ($running -and (Test-Booted $running)) {
        Write-Host "Already up: $running" -ForegroundColor DarkGray
        $script:DeviceSerial = $running
        return
    }
    if (-not (Test-Path (Join-Path $env:USERPROFILE ".android\avd\$Avd.avd"))) { New-UnitAvd }

    $arguments = @('-avd', $Avd, '-gpu', 'host', '-feature', 'GLESDynamicVersion', '-no-boot-anim', '-netdelay', 'none', '-netspeed', 'full')
    $arguments += @('-memory', "$Memory")
    if ($Cold) { $arguments += '-no-snapshot-load' }
    if ($Wipe) { $arguments += '-wipe-data' }
    if ($Headless) { $arguments += '-no-window' }
    Write-Host "Starting $Avd..." -ForegroundColor Cyan
    Start-Process -FilePath $script:Emulator -ArgumentList $arguments | Out-Null
    Write-Host 'Waiting for Android (a cold boot takes a minute or two)...' -ForegroundColor DarkGray
    $deadline = (Get-Date).AddSeconds(300)
    $device = $null
    while ((Get-Date) -lt $deadline) {
        Start-Sleep -Seconds 2
        $found = & $script:Adb devices | Select-String -Pattern '^(emulator-\d+)\s+device$'
        if ($found) {
            $device = ($found | Select-Object -First 1).Matches[0].Groups[1].Value
            $script:DeviceSerial = $device
            if (Test-Booted $device) { break }
        }
    }
    if (-not $device) { throw 'The emulator never appeared in adb devices.' }
    Wait-Boot $device
    Write-Host "Up: $device" -ForegroundColor Green
}

# ---------------------------------------------------------------- the unit's settings

function Set-UnitDisplay {
    # The AVD already has the panel; this keeps a hand-edited AVD honest and
    # undoes a `wm size` / `wm density` from an earlier session.
    Invoke-Adb shell wm size "${UnitWidth}x${UnitHeight}" | Out-Null
    Invoke-Adb shell wm density $UnitDensity | Out-Null
    Invoke-Adb shell settings put system font_scale 1.0 | Out-Null
    Invoke-Adb shell settings put global window_animation_scale 0 | Out-Null
    Invoke-Adb shell settings put global transition_animation_scale 0 | Out-Null
    Invoke-Adb shell settings put global animator_duration_scale 0 | Out-Null
    Invoke-Adb shell settings put global device_provisioned 1 | Out-Null
    Invoke-Adb shell settings put secure user_setup_complete 1 | Out-Null
    Invoke-Adb shell settings put secure immersive_mode_confirmations confirmed | Out-Null
    Invoke-Adb shell svc power stayon true | Out-Null
    Invoke-Adb shell input keyevent 82 | Out-Null
}

function Set-UnitProps {
    # The firmware's own properties, as read off the unit (qf001-props.txt), so
    # the dashboard reads the car's QF project, panel, MCU and ignition instead
    # of an AVD's defaults. `ro.*` cannot change after boot and is left out; the
    # guest keeps its own identity there on purpose (DashComponents.isEmulator).
    $file = Join-Path $PSScriptRoot 'qf001-props.txt'
    if (-not (Test-Path $file)) { throw "No qf001-props.txt next to $PSCommandPath." }
    $pairs = @(
        Get-Content -LiteralPath $file | ForEach-Object { $_.Trim() } |
            Where-Object { $_ -and -not $_.StartsWith('#') } |
            ForEach-Object {
                $cut = $_.IndexOf('=')
                if ($cut -lt 1) { return }
                [pscustomobject]@{
                    Name  = $_.Substring(0, $cut).Trim()
                    Value = $_.Substring($cut + 1).Trim()
                }
            } |
            Where-Object { $_.Name -notlike 'ro.*' }
    )
    # setprop for a sys.* is refused to a plain shell, so the guest is rooted
    # first - the image is userdebug, `adb root` works (as in Set-Family).
    Invoke-Adb root | Out-Null
    Start-Sleep -Seconds 2
    Invoke-Adb wait-for-device | Out-Null
    $commands = ($pairs | ForEach-Object { "setprop '$($_.Name)' '$($_.Value)'" }) -join '; '
    Invoke-Adb shell $commands | Out-Null

    # One readback for the lot: what the guest says it has now.
    $now = @{}
    foreach ($line in (Invoke-Adb shell getprop)) {
        if ($line -match '^\[(.+?)\]: \[(.*)\]$') { $now[$Matches[1]] = $Matches[2] }
    }
    $wrong = @($pairs | Where-Object { $now[$_.Name] -ne $_.Value })
    if ($wrong.Count -eq 0) {
        Write-Host "QF001 properties: $($pairs.Count) set, as on the unit." -ForegroundColor Green
    } else {
        Write-Host "QF001 properties: $($pairs.Count - $wrong.Count) of $($pairs.Count) set. Refused:" -ForegroundColor Yellow
        foreach ($p in $wrong) { Write-Host "  $($p.Name) = '$($now[$p.Name])', wanted '$($p.Value)'" -ForegroundColor Yellow }
    }
}

function Set-UnitSettings {
    # The unit's own Settings rows (Settings.System/Secure/Global), from
    # qf001-settings.txt - read off the unit, the same way qf001-props.txt holds
    # its properties. Not everything can come over; the file's header says what
    # was left out and why.
    $file = Join-Path $PSScriptRoot 'qf001-settings.txt'
    if (-not (Test-Path $file)) { throw "No $file." }
    $entries = Get-Content $file | Where-Object { $_ -and -not $_.StartsWith('#') } | ForEach-Object {
        $ns, $rest = $_ -split '\.', 2
        $key, $value = $rest -split '=', 2
        [pscustomobject]@{ Namespace = $ns; Key = $key; Value = $value }
    }
    Invoke-Adb root | Out-Null
    Start-Sleep -Seconds 2
    Invoke-Adb wait-for-device | Out-Null
    # 400-odd `adb shell` round-trips would take a minute; one script on the
    # guest does it in a second. LF only: sh reads a CR as part of the command.
    $body = ($entries | ForEach-Object { "settings put $($_.Namespace) '$($_.Key)' '$($_.Value)'" }) -join "`n"
    $local = Join-Path $env:TEMP 'qf001-settings.sh'
    [System.IO.File]::WriteAllText($local, "#!/system/bin/sh`n$body`n", (New-Object System.Text.UTF8Encoding($false)))
    Invoke-Adb push $local /data/local/tmp/qf001-settings.sh | Out-Null
    Invoke-Adb shell sh /data/local/tmp/qf001-settings.sh | Out-Null
    Invoke-Adb shell rm '-f' /data/local/tmp/qf001-settings.sh | Out-Null
    Remove-Item $local -Force -ErrorAction SilentlyContinue

    # A readback the way the props verb does it: a handful of keys from all three
    # namespaces, so a silent refusal shows up instead of a green line.
    $checks = @(
        @('system', 'can_current_car_mode'),
        @('system', 'KeyAcControlEnable'),
        @('global', 'KeyCanProvider'),
        @('global', 'KeyAllPackages'),
        @('secure', 'bluetooth_name')
    )
    $wrong = @()
    foreach ($c in $checks) {
        $got = ((Invoke-Adb shell settings get $c[0] $c[1]) -join '').Trim()
        $want = ($entries | Where-Object { $_.Namespace -eq $c[0] -and $_.Key -eq $c[1] }).Value
        if ($got -ne $want) { $wrong += "$($c[0]).$($c[1]) = '$got', wanted '$want'" }
    }
    if ($wrong.Count -eq 0) {
        Write-Host "QF001 settings: $($entries.Count) rows set, as on the unit." -ForegroundColor Green
    } else {
        Write-Host "QF001 settings: $($entries.Count) rows sent, these did not take:" -ForegroundColor Yellow
        foreach ($w in $wrong) { Write-Host "  $w" -ForegroundColor Yellow }
    }
}

function Grant-Permissions {
    param([string]$Package, [string[]]$Runtime, [string[]]$AppOps)
    foreach ($permission in $Runtime) {
        Invoke-Adb shell pm grant $Package $permission 2>$null | Out-Null
    }
    foreach ($op in $AppOps) {
        Invoke-Adb shell appops set $Package $op allow 2>$null | Out-Null
    }
}

function Set-UnitPermissions {
    # WRITE_SECURE_SETTINGS and READ_LOGS are `development` permissions, so the
    # shell may grant them: no rooted app and no Magisk needed for this part.
    Grant-Permissions -Package $App -Runtime @(
        'android.permission.ACCESS_FINE_LOCATION',
        'android.permission.ACCESS_COARSE_LOCATION',
        'android.permission.READ_CONTACTS',
        'android.permission.READ_CALENDAR',
        'android.permission.RECORD_AUDIO',
        'android.permission.CAMERA',
        'android.permission.POST_NOTIFICATIONS',
        'android.permission.READ_PHONE_STATE',
        'android.permission.ANSWER_PHONE_CALLS',
        'android.permission.CALL_PHONE',
        'android.permission.READ_CALL_LOG',
        'android.permission.SEND_SMS',
        'android.permission.WRITE_SECURE_SETTINGS',
        'android.permission.READ_LOGS',
        'android.permission.PACKAGE_USAGE_STATS'
    ) -AppOps @('SYSTEM_ALERT_WINDOW', 'GET_USAGE_STATS', 'MANAGE_EXTERNAL_STORAGE', 'PROJECT_MEDIA')
    Grant-Permissions -Package 'com.astra.dash.companion' -Runtime @(
        'android.permission.ACCESS_FINE_LOCATION',
        'android.permission.ACCESS_COARSE_LOCATION',
        'android.permission.ACCESS_BACKGROUND_LOCATION',
        'android.permission.READ_CONTACTS',
        'android.permission.READ_CALENDAR',
        'android.permission.READ_PHONE_STATE',
        'android.permission.READ_CALL_LOG',
        'android.permission.ANSWER_PHONE_CALLS',
        'android.permission.CALL_PHONE',
        'android.permission.SEND_SMS',
        'android.permission.POST_NOTIFICATIONS',
        'android.permission.CAMERA'
    ) -AppOps @('SYSTEM_ALERT_WINDOW')

    # Notification access is not a permission `pm grant` can hand out: it is a user
    # grant, and Astra has it on the unit too (11_Unit_Snapshot\settings_secure.txt).
    # Granted through the manager rather than by copying the setting string,
    # because NotificationManager owns that string and rewrites it - a plain
    # `settings put` of the unit's list drops the AVD's own grant instead.
    $listener = "$App/com.openauto.dash.MediaNotificationListenerService"
    Invoke-Adb shell cmd notification allow_listener $listener 2>$null | Out-Null
    $listeners = ((Invoke-Adb shell settings get secure enabled_notification_listeners) -join '').Trim()
    if ($listeners -like "*$listener*") {
        Write-Host "Notification access: $App, as on the unit." -ForegroundColor Green
    } else {
        Write-Host "Notification access: not granted (Astra shows its Grant access card)." -ForegroundColor Yellow
    }
    # SplitAccessibilityService is deliberately not offered: the unit's Settings
    # list it, but the manifest declares it exported="false", so AccessibilityManager
    # cannot bind it there either - that entry is inert on both machines.
}

# ---------------------------------------------------------------- build and install

function Install-UnitApps {
    $root = Resolve-Path (Join-Path $PSScriptRoot '..\..')
    $tasks = @(':app:installGithubDebug', ':companion:installGithubDebug')
    if ($Fake) { $tasks += ':fakeunit:installDebug' }
    # ANDROID_SERIAL keeps Gradle's install tasks on this emulator: the real
    # unit is often on adb too, over Wi-Fi, and must not be overwritten.
    $env:ANDROID_SERIAL = $script:DeviceSerial
    try {
        Push-Location $root
        Write-Host "Building and installing: $($tasks -join ' ')" -ForegroundColor Cyan
        & .\gradlew.bat @tasks --console=plain
        if ($LASTEXITCODE -ne 0) { throw "Gradle failed ($LASTEXITCODE)." }
    } finally {
        Pop-Location
        Remove-Item Env:\ANDROID_SERIAL -ErrorAction SilentlyContinue
    }
}

function Start-Astra {
    if ($TakeHome) {
        Invoke-Adb shell cmd package set-home-activity "$App/com.openauto.dash.FullscreenHomeActivity" | Out-Null
    }
    Invoke-Adb shell am force-stop $App | Out-Null
    # A start that is force-stopped inside 20 s counts as an unhealthy one, and
    # two in a row switch the maps, the 3D car and the widgets off (SafeMode.kt);
    # an install loop would land there every other time. The emulator's copy is a
    # debug build, so run-as may clear the count before the app reads it.
    Invoke-Adb shell run-as $App rm '-f' "/data/data/$App/shared_prefs/safe_mode.xml" 2>$null | Out-Null
    $started = (Invoke-Adb shell am start '-n' "$App/com.openauto.dash.MainActivity") -join ' '
    if ($started -match 'Error|does not exist') {
        Write-Host $started -ForegroundColor Yellow
    }
}

# ---------------------------------------------------------------- scenarios

function Install-FakeFirmware {
    $env:ANDROID_SERIAL = $script:DeviceSerial
    try {
        $root = Resolve-Path (Join-Path $PSScriptRoot '..\..')
        Push-Location $root
        & .\gradlew.bat :fakeunit:installDebug --console=plain
        if ($LASTEXITCODE -ne 0) { throw "Gradle failed ($LASTEXITCODE)." }
    } finally {
        Pop-Location
        Remove-Item Env:\ANDROID_SERIAL -ErrorAction SilentlyContinue
    }
}

function Push-FakeValue {
    param([int]$Module, [int]$Code, [string]$Ints)
    # Quoted '-a' and '--ei': PowerShell would read an unquoted -a as a
    # parameter of this script.
    Invoke-Adb shell am broadcast '-a' com.openauto.fakeunit.PUSH '--ei' module $Module '--ei' code $Code '--eia' ints $Ints | Out-Null
}

function Set-Family {
    param([string]$Family)
    # setprop for sys.* and persist.dashwheel.* is refused to a plain shell, so
    # the guest is rooted first (the image is userdebug: adb root works).
    Invoke-Adb root | Out-Null
    Start-Sleep -Seconds 2
    Invoke-Adb wait-for-device | Out-Null
    switch ($Family) {
        'fyt' {
            Install-FakeFirmware
            # ro.fyt.* only stick at boot; the fake's package is what names FYT.
            Invoke-Adb shell "setprop sys.carlink.type 0; setprop persist.dashwheel.family ''" | Out-Null
        }
        'qf' {
            # QF needs its own binders (com.qf.framework), which are not faked:
            # only the detection and the ignition property can be tried.
            Invoke-Adb shell "setprop sys.qf.is.acc.on true; setprop persist.dashwheel.family ''" | Out-Null
        }
        'mtc' {
            Install-FakeFirmware
            Invoke-Adb shell "setprop persist.dashwheel.family MTC" | Out-Null
        }
        'topway' {
            Install-FakeFirmware
            Invoke-Adb shell "setprop persist.dashwheel.family TOPWAY" | Out-Null
        }
        'plain' {
            Invoke-Adb uninstall com.syu.ms 2>$null | Out-Null
            Invoke-Adb shell "setprop persist.dashwheel.family ''; setprop persist.dashwheel.fytkeys ''; setprop sys.qf.is.acc.on ''; setprop sys.carlink.type ''" | Out-Null
        }
        default { throw "Unknown family '$Family' (fyt, qf, mtc, topway, plain)." }
    }
    Start-Astra
    Write-Host "Family: $Family" -ForegroundColor Green
}

function Invoke-Drive {
    # A slow drive from the given point, so the GPS, the speed and the trip log
    # have something real to chew on. Ctrl+C stops it.
    $step = 15.0 / 111320.0      # ~15 m north a second: 54 km/h
    $lat = $Lat
    $lng = $Lng
    $deadline = (Get-Date).AddSeconds($Seconds)
    Write-Host "Driving from $lat, $lng for $Seconds s (Ctrl+C stops, the fix stays)." -ForegroundColor Cyan
    while ((Get-Date) -lt $deadline) {
        Invoke-Adb emu geo fix $lng $lat | Out-Null
        $lat += $step
        $lng += $step * 0.3
        Start-Sleep -Seconds 1
    }
    Write-Host "Last fix: $([math]::Round($lat, 5)), $([math]::Round($lng, 5))" -ForegroundColor DarkGray
}

function Invoke-Scenario {
    param([string]$Name)
    switch ($Name) {
        'fyt' { Set-Family 'fyt' }
        'qf' { Set-Family 'qf' }
        'qf001' {
            # The whole unit in one go: the firmware's own properties and
            # Settings rows, then the family and a restart, so Astra reads them
            # as it does in the car.
            Set-UnitProps
            Set-UnitSettings
            Set-Family 'qf'
        }
        'mtc' { Set-Family 'mtc' }
        'topway' { Set-Family 'topway' }
        'plain' { Set-Family 'plain' }
        'drive' { Invoke-Drive }
        'ring' { Push-FakeValue -Module 2 -Code 9 -Ints '4'; Write-Host 'The fake phone is ringing.' }
        'answer' { Push-FakeValue -Module 2 -Code 9 -Ints '2'; Write-Host 'The fake phone picked up.' }
        'speed' { Push-FakeValue -Module 7 -Code 1031 -Ints '57'; Write-Host 'CAN speed 57.' }
        'keys' { Push-FakeValue -Module 0 -Code 133 -Ints '576'; Write-Host 'A wheel key came in.' }
        'acc-off' {
            Invoke-Adb shell am broadcast '-a' com.qf.action.ACC_OFF | Out-Null
            Invoke-Adb shell am broadcast '-a' com.fyt.boot.ACCOFF | Out-Null
            Write-Host 'Ignition off.'
        }
        'acc-on' {
            Invoke-Adb shell am broadcast '-a' com.qf.action.ACC_ON | Out-Null
            Invoke-Adb shell am broadcast '-a' com.fyt.boot.ACCON | Out-Null
            Write-Host 'Ignition on.'
        }
        default {
            throw "Unknown scenario '$Name'. Pick: drive, ring, answer, speed, keys, acc-on, acc-off, qf001, fyt, qf, mtc, topway, plain."
        }
    }
}

# ---------------------------------------------------------------- the verbs

function Show-Status {
    $model = ((Invoke-Adb shell getprop ro.product.model) -join '').Trim()
    $release = ((Invoke-Adb shell getprop ro.build.version.release) -join '').Trim()
    $sdk = ((Invoke-Adb shell getprop ro.build.version.sdk) -join '').Trim()
    $size = ((Invoke-Adb shell wm size) -join ' ') -replace '\s+', ' '
    $density = ((Invoke-Adb shell wm density) -join ' ') -replace '\s+', ' '
    $packages = (Invoke-Adb shell pm list packages) -join "`n"
    $mcu = ((Invoke-Adb shell getprop persist.sys.qf.mcu.version) -join '').Trim()
    $uid = ((Invoke-Adb shell id -u) -join '').Trim()
    $daemon = ((Invoke-Adb shell '[ -d /data/adb/magisk ] && echo yes') -join '').Trim()
    $manager = $packages -match 'com\.topjohnwu\.magisk'
    Write-Host "Device      $($script:DeviceSerial)"
    Write-Host "Android     $release (API $sdk)"
    Write-Host "Model       $model"
    Write-Host "Screen      $size"
    Write-Host "Density     $density"
    Write-Host "QF firmware $(if ($mcu) { "$mcu (props applied)" } else { 'not applied: unit.ps1 props' })"
    # The car the unit is configured for, straight out of the vendor Settings row.
    $car = ((Invoke-Adb shell settings get system can_current_car_mode) -join '').Trim()
    Write-Host "QF settings $(if ($car -and $car -ne 'null') { "$car (applied)" } else { 'not applied: unit.ps1 settings' })"
    # The shell runs as root on this image; an app's `su` does not, so Astra's
    # root paths (PrivApp, PMPatch, the host file) cannot be tried here - the
    # unit is where those are checked. See README.md, "Root, `su`, Magisk".
    Write-Host "Root shell  $(if ($uid -eq '0') { 'yes (adb root)' } else { 'no' })"
    # The package alone is not root: the daemon in /data/adb/magisk is what runs
    # `su`. The magisk verb installs the app for looks; this stays 'no' either way.
    Write-Host "Root apps   $(if ($daemon) { 'yes (Magisk daemon)' } else { 'no: the image su is shell-only (unit-only work)' })"
    Write-Host "Magisk app  $(if ($daemon) { 'installed, with its daemon' } elseif ($manager) { 'installed, without a daemon (icon only)' } else { 'not installed: unit.ps1 magisk' })"
    Write-Host "Astra       $(if ($packages -match [regex]::Escape($App)) { 'installed' } else { 'not installed' })"
    Write-Host "Astra Link  $(if ($packages -match 'com\.astra\.dash\.companion') { 'installed' } else { 'not installed' })"
    Write-Host "Fake unit   $(if ($packages -match 'com\.syu\.ms') { 'installed' } else { 'not installed' })"
}

function Write-Layer {
    param([string]$Name, [string]$Unit, [string]$Here, [string]$Verdict, [string]$Colour = 'Yellow')
    Write-Host $Name -ForegroundColor White
    Write-Host "  the unit  $Unit"
    Write-Host "  here      $Here"
    Write-Host "  verdict   $Verdict" -ForegroundColor $Colour
    Write-Host ''
}

# ---------------------------------------------------------------- the custom chrome

# Everything the driver touches on the unit that is not Astra: the bars, the
# popups, the airco panel, the app drawer, and the menu behind the 8888 code.
# All of it was pulled off the unit into custom_bars_only/ (PA:
# 04_Overlays_and_SystemUI), so "copy the firmware" for this layer is a question
# that can just be asked: install them and read the answer. The Answer column is
# what this AVD said on 2026-12-06; `unit.ps1 chrome` asks again.
$script:ChromeItems = @(
    @{ What = 'the bottom bar with its swipe zones, the volume and Bluetooth popups'
       Package = 'com.qf.navigationbar'
       Path = 'custom_bars_only\QF_NavigationBar_GongBanVS_CUSTOM_V1.apk'
       Answer = 'INSTALL_FAILED_SHARED_USER_INCOMPATIBLE: no signatures that match those in shared user android.uid.system' }
    @{ What = 'the airco panel and the CAN popups'
       Package = 'com.qf.vehicle'
       Path = 'custom_bars_only\QF_Canbus_3D.apk'
       Answer = 'INSTALL_FAILED_SHARED_USER_INCOMPATIBLE: no signatures that match those in shared user android.uid.system' }
    @{ What = 'the app drawer'
       Package = 'com.android.launcher.horizon'
       Path = 'default_launcher\QF_Launcher_Horizon.apk'
       Answer = 'INSTALL_FAILED_SHARED_USER_INCOMPATIBLE: no signatures that match those in shared user android.uid.system' }
    @{ What = 'Car Settings, the menu behind the 8888 code'
       Package = 'com.qf.carsettings'
       Path = 'custom_bars_only\from_headunit\QF_CarSettings.apk'
       Answer = 'INSTALL_FAILED_NO_MATCHING_ABIS: Failed to extract native libraries, res=-113' }
    @{ What = 'the Settings app (we have its 413 rows as data, not as an app)'
       Package = 'com.android.settings'
       Path = 'custom_bars_only\from_headunit\Settings.apk'
       Answer = 'INSTALL_PARSE_FAILED_NOT_APK: Failed to parse base.apk' }
    @{ What = 'the framework those apps call'
       Package = 'com.qf.framework'
       Path = 'custom_bars_only\from_headunit\com.qf.framework.apk'
       Answer = 'INSTALL_FAILED_NO_MATCHING_ABIS: Failed to extract native libraries, res=-113' }
    @{ What = 'the theme package'
       Package = 'com.qf.theme'
       Path = 'custom_bars_only\from_headunit\com.qf.theme.apk'
       Answer = 'INSTALL_FAILED_SHARED_USER_INCOMPATIBLE: no signatures that match those in shared user android.uid.system' }
    @{ What = 'the SystemUI itself (patched: legacy recents)'
       Package = 'com.android.systemui'
       Path = 'custom_bars_only\from_headunit\SystemUIWithLegacyRecents.apk'
       Answer = 'INSTALL_FAILED_INVALID_APK: Package com.android.systemui is a persistent app. Persistent apps are not updateable.' }
    @{ What = 'the red status bar and topbar'
       Package = 'com.qf.overlay.systemui.topbar'
       Path = 'custom_bars_only\overlay_systemui_topbar_full.apk'
       Answer = 'INSTALL_FAILED_INTERNAL_ERROR: Overlay and target com.android.systemui signed with different certificates, and the overlay lacks <overlay android:targetName>' }
    @{ What = 'the 30% high nav bar'
       Package = 'com.qf.overlay.navbar.compact'
       Path = 'custom_bars_only\overlay_navbar_30pct.apk'
       Answer = 'INSTALL_FAILED_INTERNAL_ERROR: must target Q or later, or be signed with the platform certificate' }
    @{ What = 'the red Car Settings theme'
       Package = 'com.qf.overlay.carsettings.red'
       Path = 'custom_bars_only\overlay_carsettings_rood.apk'
       Answer = 'INSTALL_FAILED_INTERNAL_ERROR: must target Q or later, or be signed with the platform certificate' }
    @{ What = 'bar labels (ours: it writes the bar''s chords)'
       Package = 'com.qf.barlabels'
       Path = 'custom_bars_only\bar_labels.apk'
       Answer = 'Success' }
    @{ What = 'SystemUI motion (ours)'
       Package = 'com.astra.systemui.motion'
       Path = 'custom_bars_only\AstraSystemUIMotion.apk'
       Answer = 'Success' }
    @{ What = 'the 3D modal (ours)'
       Package = 'com.qf.astra3d'
       Path = 'custom_bars_only\Astra3DModal.apk'
       Answer = 'Success' }
)

function Get-ChromeFolder {
    param([string]$Path)
    $folder = if ($Path) { (Resolve-Path $Path).Path } else { (Resolve-Path (Join-Path $PSScriptRoot '..\..\..\..')).Path }
    if (-not (Test-Path (Join-Path $folder 'custom_bars_only'))) {
        throw "No custom_bars_only in ${folder}: point -From at the folder above 'Dashwheel Fork'."
    }
    return $folder
}

function Get-InstallVerdict {
    # The package manager's own words, shortened to what they mean. Every case
    # below is a string read off this AVD; an unknown one prints as it came.
    param([string]$Output)
    if ($Output -match 'Success') { return @{ Text = 'installed'; Colour = 'Green' } }
    if ($Output -match 'SHARED_USER_INCOMPATIBLE') {
        return @{ Text = 'refused: it runs as android.uid.system, signed with the vendor key'; Colour = 'Yellow' }
    }
    if ($Output -match 'NO_MATCHING_ABIS') {
        return @{ Text = 'refused: arm64 native libraries, this guest is x86_64'; Colour = 'Yellow' }
    }
    if ($Output -match 'different certificates') {
        return @{ Text = 'refused: an overlay must be signed like its target'; Colour = 'Yellow' }
    }
    if ($Output -match 'must target Q or later') {
        return @{ Text = 'refused: a pre-Q overlay needs the platform certificate'; Colour = 'Yellow' }
    }
    if ($Output -match 'Persistent apps are not updateable') {
        return @{ Text = 'refused: a persistent system app cannot be installed over'; Colour = 'Yellow' }
    }
    if ($Output -match 'NOT_APK') {
        return @{ Text = 'refused: the pulled file does not parse as an APK'; Colour = 'Yellow' }
    }
    return @{ Text = ($Output -split "`n")[0].Trim(); Colour = 'Yellow' }
}

function Show-Chrome {
    # The question in the user's words: "but the controls, the topbar, the bottom
    # bar, the custom settings menu with 8888 - everything that was custom". The
    # bars the driver touches are Astra's own (TopBar.kt, BarItems.kt), which is
    # why this AVD's bar looks like the car's. The layer underneath is the unit's
    # own apps, and those can be handed to the AVD as they are: every line below
    # is the package manager's verdict, not an opinion.
    $folder = Get-ChromeFolder -Path $From
    $script:DeviceSerial = Get-EmulatorSerial
    $online = [bool]$script:DeviceSerial
    Write-Host 'The unit''s own chrome, tried on this AVD' -ForegroundColor Cyan
    Write-Host $(if ($online) { "  measuring on $($script:DeviceSerial)" } else { '  no emulator running: showing what it answered on 2026-12-06' }) -ForegroundColor DarkGray
    Write-Host ''
    $installed = 0
    foreach ($item in $script:ChromeItems) {
        $file = Join-Path $folder $item.Path
        if (-not (Test-Path $file)) {
            $verdict = @{ Text = 'not on this disk: ' + $item.Path; Colour = 'DarkGray' }
        } elseif ($online) {
            $out = (& $script:Adb -s $script:DeviceSerial install -r $file 2>&1) -join ' '
            $verdict = Get-InstallVerdict -Output $out
        } else {
            $verdict = Get-InstallVerdict -Output $item.Answer
        }
        if ($verdict.Text -eq 'installed') { $installed++ }
        Write-Host "  $($item.What)" -ForegroundColor White
        Write-Host "    $($item.Package)"
        Write-Host "    $($verdict.Text)" -ForegroundColor $verdict.Colour
    }
    Write-Host ''
    Write-Host "$installed of $($script:ChromeItems.Count) install. Those are ours; they run here with nothing to attach to." -ForegroundColor DarkGray
    Write-Host 'The rest are the unit''s own UI: android.uid.system, arm64 code or the platform key, in the AVD''s own words.' -ForegroundColor DarkGray
    Write-Host 'What the driver touches on the bars is Astra''s and is in the picture: unit.ps1 shot.' -ForegroundColor DarkGray
}

function Show-Layers {
    # The question behind this verb, in the user's words: "you just need to copy
    # the entire firmware on it, not just Android". Copying is the one thing that
    # does not work, and this prints why, layer by layer. Nothing here talks to a
    # device: these are measurements off the unit (11_Unit_Snapshot), so it reads
    # the same with no AVD and no unit attached.
    Write-Host 'The unit, layer by layer' -ForegroundColor Cyan
    Write-Host ''
    Write-Layer 'SoC and Android' `
        'uis7862s_1h10, arm64-v8a, 4 GB, Android 10 (API 29), 768x1024 @160 dpi' `
        'ranchu, x86_64, 3-4 GB, Android 10 (API 29), 768x1024 @160 dpi' `
        'matching wherever Astra can look: API, panel, density, RAM' 'Green'
    Write-Layer 'The firmware, as data' `
        '74 QF001 properties, 413 Settings rows, MCU QF05.V02.13.20251124.004121, build QF001.20260720.131849' `
        'qf001-props.txt + qf001-settings.txt, applied by props / settings / scenario qf001' `
        'copied: the firmware''s own configuration, row for row' 'Green'
    Write-Layer 'The firmware, as code' `
        'com.qf.framework, com.syu.ms (mcu_service), com.qf.carsettings (the menu behind 8888), com.qf.navigationbar (the bar), com.qf.vehicle (airco), the overlays, /system/preloadapp' `
        'none of it; :fakeunit stands in for the broadcasts only' `
        'not copyable: android.uid.system, arm64 code on an x86_64 guest, platform-signed overlays, vendor framework classes' 'Yellow'
    Write-Layer 'The MCU' `
        'a second chip on the SoC''s UART, binary FYT frames, opened by mcu_service with root' `
        'no UART, no chip, no mcu_service' `
        'not reproducible in an Android emulator at all' 'Yellow'
    Write-Layer 'The boot' `
        'boot.img: a 36.7 MB Unisoc kernel and its own ramdisk, init and fstab (dumped in PA\11_Unit_Snapshot\boot)' `
        'the SDK''s kernel-ranchu + ramdisk.img' `
        'not copyable: a kernel and a device tree are built for one board' 'Yellow'
    Write-Host 'What does run the firmware: the unit, or a second one of the same build on a bench.' -ForegroundColor DarkGray
    Write-Host ''
    # The layer the driver actually sees, so it gets its own list: the vendor's
    # bars, panels and menus, each with the package manager's answer from
    # `unit.ps1 chrome`. The bars the driver touches are Astra's own; this is the
    # app underneath them.
    Write-Host 'The custom chrome, as the AVD answered' -ForegroundColor Cyan
    foreach ($item in $script:ChromeItems) {
        $short = ($item.Answer -split ':')[0]
        $colour = if ($short -eq 'Success') { 'Green' } else { 'Yellow' }
        Write-Host ('  {0,-36} {1}' -f $item.Package, $short) -ForegroundColor $colour
    }
    Write-Host '  The full strings, and the same list asked again on a running AVD: unit.ps1 chrome' -ForegroundColor DarkGray
    Write-Host 'An AVD runs Astra, not the car: its job is the panel, the API, the props and Settings, and the MCU''s broadcasts.' -ForegroundColor DarkGray
}

# ---------------------------------------------------------------- the 8888 menu

function Read-FactoryFile {
    # qf001-factory.txt as rows. Its header says what the file is and why it is
    # the copy; a row is `number|label|value`.
    param([string]$Path)
    $rows = @(
        Get-Content -LiteralPath $Path |
            Where-Object { $_ -and -not $_.StartsWith('#') } |
            ForEach-Object {
                $number, $label, $value = $_ -split '\|', 3
                [pscustomobject]@{ Number = $number.Trim(); Label = $label; Value = $value }
            }
    )
    return ,$rows
}

function ConvertFrom-UiDump {
    # One uiautomator dump, in the shape of qf001-factory.txt: the numbered label,
    # and what sits on the same line. A row is the label's own centre line +-6 px,
    # which is how this screen draws it - the switch a row owns is on that line,
    # and so is its value.
    param([string]$Path)
    [xml]$dump = Get-Content -LiteralPath $Path
    $nodes = @(
        foreach ($node in $dump.SelectNodes('//node')) {
            if ($node.bounds -notmatch '\[(\d+),(\d+)\]\[(\d+),(\d+)\]') { continue }
            [pscustomobject]@{
                Centre = [int](([int]$Matches[2] + [int]$Matches[4]) / 2)
                Left   = [int]$Matches[1]
                Text   = [string]$node.text
                Class  = [string]$node.class
                On     = [string]$node.checked
            }
        }
    )
    $rows = @(
        foreach ($label in ($nodes | Where-Object { $_.Text -match '^\d+$' })) {
            $line = @($nodes | Where-Object { [math]::Abs($_.Centre - $label.Centre) -le 6 -and $_.Text -ne $label.Text })
            $labelText = ($line | Where-Object { $_.Class -match 'TextView' -and $_.Text } |
                Sort-Object Left | Select-Object -First 1).Text
            if (-not $labelText) { continue }
            $values = @($line | Where-Object { $_.Class -match 'TextView' -and $_.Text } |
                Sort-Object Left | Select-Object -Skip 1 | ForEach-Object { $_.Text })
            $radios = @($line | Where-Object { $_.Class -match 'RadioButton' } | Sort-Object Left)
            $switch = $line | Where-Object { $_.Class -match 'CheckBox' } | Select-Object -First 1
            $value = if ($values.Count) {
                $values -join ' / '
            } elseif ($radios.Count) {
                # The checked one in brackets, as the file records it.
                ($radios | ForEach-Object { if ($_.On -eq 'true') { "[$($_.Text)]" } else { $_.Text } }) -join ' / '
            } elseif ($switch) {
                if ($switch.On -eq 'true') { 'on' } else { 'off' }
            } else { '' }
            [pscustomobject]@{ Number = $label.Text; Label = $labelText; Value = $value }
        }
    )
    return ,$rows
}

function Read-FactoryFromUnit {
    # The menu itself, screen by screen, because the app cannot run here: start
    # the activity on the unit, dump, scroll, dump until no new number comes up,
    # then one Back so the unit is left where it was. Read-only: nothing on that
    # screen is pressed but Back.
    param([string]$Unit)
    $state = ((& $script:Adb -s $Unit get-state 2>&1) -join ' ').Trim()
    if ($state -ne 'device') {
        Write-Host "  $Unit is not on adb: $state" -ForegroundColor Yellow
        return ,@()
    }
    $remote = '/data/local/tmp/astra-factory.xml'
    $local = Join-Path $env:TEMP 'astra-factory.xml'
    Remove-Item $local -Force -ErrorAction SilentlyContinue
    & $script:Adb -s $Unit shell am start -n com.qf.carsettings/.activity.FactorySettingsActivity 2>$null | Out-Null
    Start-Sleep -Seconds 3
    # The activity keeps its scroll position when it is opened again, so go to the
    # top first: a finger dragging down walks the list back to row 1.
    for ($i = 0; $i -lt 6; $i++) {
        & $script:Adb -s $Unit shell input swipe 400 250 400 900 200 | Out-Null
        Start-Sleep -Milliseconds 300
    }
    $rows = New-Object System.Collections.Generic.List[object]
    $seen = @{}
    $empty = 0
    # Rows are ~91 px tall on this panel; a 250 px drag is under three rows, so a
    # row cannot slip between two dumps. 24 screens is past the end of 47 rows.
    for ($screen = 1; $screen -le 24; $screen++) {
        & $script:Adb -s $Unit shell uiautomator dump $remote 2>$null | Out-Null
        & $script:Adb -s $Unit pull $remote $local 2>$null | Out-Null
        if (-not (Test-Path $local)) { break }
        $new = 0
        foreach ($row in (ConvertFrom-UiDump -Path $local)) {
            if ($seen.ContainsKey($row.Number)) { continue }
            $seen[$row.Number] = $true
            $rows.Add($row)
            $new++
        }
        Remove-Item $local -Force -ErrorAction SilentlyContinue
        if ($new -eq 0) {
            # The end of the list, or a frame caught mid-scroll: one more try
            # before calling it the end.
            if ($empty -ge 1) { break }
            $empty++
        } else { $empty = 0 }
        & $script:Adb -s $Unit shell input swipe 400 800 400 550 200 | Out-Null
        Start-Sleep -Milliseconds 900
    }
    & $script:Adb -s $Unit shell rm -f $remote | Out-Null
    & $script:Adb -s $Unit shell input keyevent 4 | Out-Null
    return ,$rows
}

function Compare-FactoryDrift {
    # What the unit shows now against what the file holds: a firmware update or a
    # car-model change is what moves this menu, so say so when it moved, and
    # rewrite the rows (never the header) only when asked with -Save.
    param($rows, $recorded, [bool]$live, [string]$file, [string]$unit, [switch]$Save)
    if (-not $live) { return }
    $drift = @(
        foreach ($row in $rows) {
            $old = $recorded | Where-Object { $_.Number -eq $row.Number } | Select-Object -First 1
            if (-not $old) { "new row $($row.Number): $($row.Label) = '$($row.Value)'" }
            elseif ($old.Label -ne $row.Label -or $old.Value -ne $row.Value) {
                "changed $($row.Number): '$($old.Label)' '$($old.Value)' -> '$($row.Label)' '$($row.Value)'"
            }
        }
        foreach ($old in $recorded) {
            if (-not ($rows | Where-Object { $_.Number -eq $old.Number })) { "gone: $($old.Number) $($old.Label)" }
        }
    )
    if ($drift.Count -eq 0) {
        Write-Host 'Same as qf001-factory.txt, row for row.' -ForegroundColor Green
    } else {
        Write-Host 'qf001-factory.txt is out of date:' -ForegroundColor Yellow
        foreach ($d in $drift) { Write-Host "  $d" -ForegroundColor Yellow }
    }
    if (-not $Save) { return }
    $lines = Get-Content -LiteralPath $file
    $firstRow = ($lines | Select-String -Pattern '^\d+\|' | Select-Object -First 1).LineNumber
    $header = if ($firstRow) { $lines[0..($firstRow - 2)] } else { $lines }
    $body = $rows | ForEach-Object { '{0}|{1}|{2}' -f $_.Number, $_.Label, $_.Value }
    Set-Content -LiteralPath $file -Value ($header + $body) -Encoding UTF8
    Write-Host "Rewrote qf001-factory.txt: $($rows.Count) rows from $unit." -ForegroundColor Green
}

function Show-Factory {
    # The menu behind the 8888 press - what the user means by "custom settings
    # menu met 8888 invoer". com.qf.carsettings cannot install here (arm32 only,
    # android.uid.system) and even a running copy would draw an empty screen
    # without the vendor service and the MCU behind it, so what comes over is the
    # menu itself: every row, in the order the screen draws it, with its value,
    # read off the unit's own UI and into a file anyone can diff.
    param([switch]$Save)
    $file = Join-Path $PSScriptRoot 'qf001-factory.txt'
    if (-not (Test-Path $file)) { throw "No qf001-factory.txt next to $PSCommandPath." }
    $recorded = Read-FactoryFile -Path $file
    # -Serial names a device to read (any), else the unit on adb. With neither,
    # the recording prints: the AVD has no such screen to read.
    $unit = if ($Serial) { $Serial } else { Get-UnitSerial }
    Write-Host 'The 8888 menu: com.qf.carsettings'' factory screen' -ForegroundColor Cyan
    Write-Host '  number|label|value, in the order the screen draws it' -ForegroundColor DarkGray
    Write-Host ''
    $live = $false
    if ($unit) {
        Write-Host "  reading $unit, one dump per screen ..." -ForegroundColor DarkGray
        $rows = Read-FactoryFromUnit -Unit $unit
        $live = $rows.Count -gt 0
        if (-not $live) {
            Write-Host '  printing the recording from qf001-factory.txt instead.' -ForegroundColor DarkGray
        }
    } else {
        Write-Host '  no unit on adb. The AVD cannot draw this screen (see the file''s header);' -ForegroundColor DarkGray
        Write-Host '  this is the recording from 2026-12-06.' -ForegroundColor DarkGray
    }
    if (-not $live) { $rows = $recorded }
    foreach ($row in $rows) {
        # At least two spaces between label and value: the longest label ("Allow
        # installation of applications from unknown sources") is wider than the
        # column, and must not run into its own value.
        $pad = ' ' * [Math]::Max(2, 55 - $row.Label.Length)
        Write-Host ('{0,3}  {1}{2}{3}' -f $row.Number, $row.Label, $pad, $row.Value)
    }
    Write-Host ''
    Write-Host "$($rows.Count) rows, numbered 1 to 47 on the screen itself." -ForegroundColor DarkGray
    Compare-FactoryDrift -rows $rows -recorded $recorded -live $live -file $file -unit $unit -Save:$Save
    Write-Host 'Item 1 is the one row that is also Settings: global.KeyCarBand, global.KeyCarVersion, system.can_current_car_mode - rows props/settings put on the AVD.' -ForegroundColor DarkGray
    Write-Host 'The rest lives behind com.qf.framework''s TRANSACTION_restoreFactorySettings: the file records them, it cannot set them.' -ForegroundColor DarkGray
}

function Save-Screenshot {
    $folder = Join-Path $PSScriptRoot 'shots'
    if (-not (Test-Path $folder)) { New-Item -ItemType Directory -Path $folder | Out-Null }
    $path = Join-Path $folder ('{0}.png' -f (Get-Date -Format 'yyyyMMdd-HHmmss'))
    Invoke-Adb shell screencap '-p' /sdcard/astra-shot.png | Out-Null
    Invoke-Adb pull /sdcard/astra-shot.png $path | Out-Null
    Invoke-Adb shell rm /sdcard/astra-shot.png | Out-Null
    Write-Host "Saved $path" -ForegroundColor Green
}

function Connect-Unit {
    # Every verb that needs the guest comes through here: boot it if it isn't up.
    Start-UnitEmulator -Wipe:$WipeData
    Set-UnitDisplay
}

# ---------------------------------------------------------------- the Magisk app

function Get-UnitSerial {
    # The real unit, when it is on adb too (Wi-Fi or USB): every other device
    # than the emulator. Only the magisk verb wants it.
    $serial = (& $script:Adb devices) | Select-Object -Skip 1 |
        Where-Object { $_ -match "`tdevice$" } |
        ForEach-Object { ($_ -split "`t")[0] } |
        Where-Object { $_ -notmatch '^emulator-' } |
        Select-Object -First 1
    return $serial
}

function Save-MagiskApk {
    # The manager off the unit, once, into the user's cache: the AVD should show
    # the app the unit runs (27.0), not something downloaded, and no 15 MB apk
    # belongs in the repository.
    param([string]$Path)
    if ($Path) {
        if (-not (Test-Path $Path)) { throw "No APK at $Path." }
        return (Resolve-Path $Path).Path
    }
    $cache = Join-Path $env:LOCALAPPDATA 'Astra\emulator\apk'
    $unit = Get-UnitSerial
    if (-not $unit) {
        # No unit: reuse whatever was pulled before, if anything was.
        $hit = Get-ChildItem $cache -Filter 'magisk-*.apk' -ErrorAction SilentlyContinue |
            Sort-Object LastWriteTime -Descending | Select-Object -First 1
        if ($hit) { return $hit.FullName }
        throw "No unit on adb and no cached APK in $cache. Connect the unit (it is where the app lives), or pass -Apk <file>."
    }
    $apk = (((& $script:Adb -s $unit shell pm path com.topjohnwu.magisk) -join '').Trim()) -replace '^package:', ''
    if (-not $apk) { throw "No Magisk app on $unit (pm path com.topjohnwu.magisk is empty)." }
    # The manager's own version, which is not the daemon's: on this unit the app
    # is 30.6 and the daemon it drives is 27.0.
    $version = (((& $script:Adb -s $unit shell 'dumpsys package com.topjohnwu.magisk | grep -m1 versionName=') -join '').Trim()) -replace '^versionName=', ''
    if (-not $version) { $version = 'manager' }
    $cached = Join-Path $cache "magisk-$version.apk"
    if (Test-Path $cached) { return $cached }
    New-Item -ItemType Directory -Force -Path $cache | Out-Null
    Write-Host "Pulling $apk ($version) off $unit" -ForegroundColor Cyan
    # /data/app is not readable by the shell user; the unit's su is what copies it.
    & $script:Adb -s $unit shell "su -c `"cat '$apk' > /sdcard/magisk-pull.apk`"" | Out-Null
    & $script:Adb -s $unit pull /sdcard/magisk-pull.apk $cached | Out-Null
    & $script:Adb -s $unit shell 'rm -f /sdcard/magisk-pull.apk' | Out-Null
    if (-not (Test-Path $cached)) { throw 'The pull produced no file.' }
    # One manager at a time in the cache.
    Get-ChildItem $cache -Filter 'magisk-*.apk' | Where-Object { $_.FullName -ne $cached } | Remove-Item -Force -ErrorAction SilentlyContinue
    return $cached
}

function Install-MagiskApp {
    # What this buys: the AVD lists the same app the unit lists, so a demo and a
    # screenshot match the car. What it does not buy: root. There is no Magisk
    # daemon in the emulator (no boot image to patch, no fastboot), so the app
    # opens on "requires additional setup" and every app-level `su` still fails.
    # Astra never looks for the package (only `su`), so the tests stay the same.
    $file = Save-MagiskApk -Path $Apk
    Write-Host "Installing $(Split-Path $file -Leaf) in $($script:DeviceSerial)" -ForegroundColor Cyan
    $out = (& $script:Adb -s $script:DeviceSerial install -r $file) -join ' '
    if ($out -notmatch 'Success') { throw "install failed: $out" }
    Write-Host 'Installed. It is an icon: no Magisk daemon in the AVD, so root apps still fail here (unit-only work).' -ForegroundColor Yellow
}


# ---------------------------------------------------------------- dispatch

Get-Sdk
if ($Action -eq 'help') {
    Get-Help $PSCommandPath -Detailed
    return
}

switch ($Action) {
    'create' { New-UnitAvd -Recreate:$Force }
    'boot' { Connect-Unit; Set-UnitPermissions }
    'run' {
        Connect-Unit
        Install-UnitApps
        Set-UnitPermissions
        if ($Fake) { Set-Family 'fyt' } else { Start-Astra }
        Write-Host 'Up. install  after a change,  logs  to watch,  shot  for a picture,  scenario  to drive.' -ForegroundColor DarkGray
    }
    'install' {
        if (-not ($script:DeviceSerial = Get-EmulatorSerial)) { Connect-Unit }
        Install-UnitApps
        Set-UnitPermissions
        Start-Astra
    }
    'launch' {
        if (-not ($script:DeviceSerial = Get-EmulatorSerial)) { Connect-Unit }
        Start-Astra
    }
    'status' {
        if (-not ($script:DeviceSerial = Get-EmulatorSerial)) { throw 'No emulator is running.' }
        Show-Status
    }
    'logs' {
        if (-not ($script:DeviceSerial = Get-EmulatorSerial)) { throw 'No emulator is running.' }
        & $script:Adb -s $script:DeviceSerial logcat '-v' time '-s' @($Tags.Split(' '))
    }
    'scenario' {
        if (-not ($script:DeviceSerial = Get-EmulatorSerial)) { Connect-Unit }
        Invoke-Scenario $Scenario
    }
    'props' {
        if (-not ($script:DeviceSerial = Get-EmulatorSerial)) { Connect-Unit }
        Set-UnitProps
    }
    'settings' {
        if (-not ($script:DeviceSerial = Get-EmulatorSerial)) { Connect-Unit }
        Set-UnitSettings
    }
    'layers' { Show-Layers }
    'chrome' { Show-Chrome }
    'factory' { Show-Factory -Save:$Save }
    'magisk' {
        if (-not ($script:DeviceSerial = Get-EmulatorSerial)) { Connect-Unit }
        Install-MagiskApp
    }
    'shot' {
        if (-not ($script:DeviceSerial = Get-EmulatorSerial)) { throw 'No emulator is running.' }
        Save-Screenshot
    }
    'stop' {
        $serial = Get-EmulatorSerial
        if ($serial) { & $script:Adb -s $serial emu kill | Out-Null; Write-Host 'Stopped.' }
        else { Write-Host 'No emulator is running.' -ForegroundColor DarkGray }
    }
    'wipe' {
        $dir = Join-Path $env:USERPROFILE ".android\avd\$Avd.avd"
        if (-not (Test-Path $dir)) { Write-Host "No AVD '$Avd'." -ForegroundColor DarkGray; break }
        if (-not $Force) {
            Write-Host "This deletes '$Avd' and its data. Add -Force to do it." -ForegroundColor Yellow
            break
        }
        $serial = Get-EmulatorSerial
        if ($serial) { & $script:Adb -s $serial emu kill | Out-Null; Start-Sleep -Seconds 3 }
        Remove-Item -Recurse -Force $dir
        Remove-Item -Force (Join-Path $env:USERPROFILE ".android\avd\$Avd.ini") -ErrorAction SilentlyContinue
        Write-Host "Removed '$Avd'." -ForegroundColor Green
    }
}

