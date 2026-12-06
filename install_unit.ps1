<#
.SYNOPSIS
    Installs Astra (or Astra Link) on the head unit in one streamed step.

.DESCRIPTION
    adb install --streaming sends the APK through the install session itself:
    no copy left in /data/local/tmp, no second read on the unit, and no separate
    pm install round. That replaces the push-then-install pair the 4-ABI debug
    APK needed (about 85 s of Wi-Fi per install on the unit); the arm64-v8a APK
    the build scripts make is 115 MB instead of 188 MB before that.

    It installs the newest APK in the module's build/ (with -Build: builds it
    first), refuses an APK whose ABIs the unit cannot run, and prints how long the
    install took and how fast that was.

.EXAMPLE
    .\install_unit.ps1                  # newest launcher APK, streamed install
    .\install_unit.ps1 -Build           # build, then install
    .\install_unit.ps1 -Build -Launch   # build, install, start Astra again
    .\install_unit.ps1 -Link            # Astra Link (the phone app)
    .\install_unit.ps1 -Apk .\out\app-github-debug.apk
    .\install_unit.ps1 -Serial 192.168.2.10:35861

.NOTES
    The unit's address is DHCP, so -Serial (or ASTRA_UNIT_SERIAL) is how it is
    pointed at whatever address the unit has today; without either, the script
    lists the devices adb can see.
#>
[CmdletBinding()]
param(
    [string]$Serial,
    [switch]$Link,
    [ValidateSet('github', 'play')][string]$Edition = 'github',
    [string]$Apk,
    [switch]$Build,
    [switch]$Launch,
    [switch]$Force,
    [string]$Abis = 'arm64-v8a'
)

. (Join-Path $PSScriptRoot 'build_common.ps1')

if (-not $Serial) { $Serial = $UnitSerial }
$module = if ($Link) { 'astra-link' } else { 'astra-launcher' }
$package = if ($Link) { 'com.astra.dash.companion' } else { $LauncherPackage }

$adb = Get-Adb
Connect-Unit -Adb $adb -Serial $Serial

# ---------------------------------------------------------------- which APK

if (-not $Apk) {
    $found = Get-AstraApk -Module $module -Edition $Edition
    if ($found) {
        $Apk = $found.FullName
    } elseif (-not $Build) {
        Write-Host "No $Edition debug APK in android\$module\build yet; building it first." -ForegroundColor Yellow
        $Build = $true
    }
}
if ($Build) {
    $script = if ($Link) { 'build_link.ps1' } else { 'build_launcher.ps1' }
    & (Join-Path $PSScriptRoot $script) -Edition $Edition -Abis $Abis
    $Apk = (Get-AstraApk -Module $module -Edition $Edition).FullName
}
if (-not $Apk -or -not (Test-Path -LiteralPath $Apk)) {
    throw "No APK to install ($Apk). Build one with .\build_launcher.ps1 or .\build_link.ps1."
}
$file = Get-Item -LiteralPath $Apk

# ---------------------------------------------------------------- is it the unit's ABI

$unitAbis = @(((& $adb -s $Serial shell getprop ro.product.cpu.abilist) -join '').Trim() -split ',')
$apkAbis = @(Get-ApkAbis -Path $file.FullName)
if ($apkAbis.Count -gt 0 -and -not ($apkAbis | Where-Object { $unitAbis -contains $_ })) {
    # None of the APK's native libraries can load on this device: the install
    # would say Success and the app would die on the first call into one.
    $message = "The APK carries {0}, the device runs {1}: none of them can load." -f ($apkAbis -join ', '), ($unitAbis -join ', ')
    if (-not $Force) {
        Write-Host $message -ForegroundColor Red
        Write-Host "Build one for it (.\build_launcher.ps1 -Abis '' with every ABI asked for), or pass -Force to install anyway." -ForegroundColor Yellow
        exit 1
    }
    Write-Host $message -ForegroundColor Yellow
}

# ---------------------------------------------------------------- install

$mb = $file.Length / 1MB
Write-Host ''
Write-Host ("Installing {0} ({1:N1} MB) on {2} ..." -f $file.Name, $mb, $Serial) -ForegroundColor Cyan

# An install of com.astra.dash restarts it, so this takes the unit lock the other
# agents read (PA\AgentChat.md rule 2) and empties it again when it is done.
$locked = Enter-UnitLock -Action ("install {0} on {1}" -f $file.Name, $Serial)
$code = 1
$out = ''

try {
    $watch = [Diagnostics.Stopwatch]::StartNew()
    $out = (& $adb -s $Serial install -r -t --streaming $file.FullName 2>&1) -join "`n"
    $code = $LASTEXITCODE
    if ($code -ne 0 -and $out -match 'streaming') {
        # platform-tools older than 31 does not know --streaming; it still installs,
        # by pushing first.
        $out = (& $adb -s $Serial install -r -t $file.FullName 2>&1) -join "`n"
        $code = $LASTEXITCODE
    }
    $watch.Stop()

    if ($code -eq 0 -and $out -match 'Success') {
        $seconds = [math]::Max($watch.Elapsed.TotalSeconds, 0.1)
        Write-Host ("Installed {0} in {1:N1} s ({2:N1} MB/s)." -f $package, $seconds, ($mb / $seconds)) -ForegroundColor Green

        # ---------------------------------------------------------------- back on screen

        if ($Launch) {
            & $adb -s $Serial shell am force-stop $package | Out-Null
            # Two starts that are force-stopped inside 20 s switch the maps, the 3D car
            # and the widgets off (SafeMode.kt); an install loop would land there every
            # other time. The unit runs a debug build, so run-as may clear the count.
            & $adb -s $Serial shell run-as $package rm -f "/data/data/$package/shared_prefs/safe_mode.xml" 2>$null | Out-Null

            $component = $LauncherActivity
            if ($Link) {
                $resolved = ((& $adb -s $Serial shell cmd package resolve-activity --brief $package 2>$null) -join "`n")
                $resolved = ($resolved -split "`n" | Where-Object { $_ -match '/' } | Select-Object -Last 1)
                if ($resolved) { $component = $resolved.Trim() }
            }
            $started = (& $adb -s $Serial shell am start -n $component) -join ' '
            if ($started -match 'Error|does not exist') {
                Write-Host $started -ForegroundColor Yellow
            } else {
                Write-Host "Started $component." -ForegroundColor Green
            }
        }
    }
} finally {
    Exit-UnitLock -Taken $locked
}

if ($code -ne 0 -or $out -notmatch 'Success') {
    Write-Host $out -ForegroundColor Red
    Write-Host "Install failed (exit $code)." -ForegroundColor Red
    exit 1
}
