<#
.SYNOPSIS
    The settings the local build and install scripts share.

.DESCRIPTION
    build_launcher.ps1, build_link.ps1 and install_unit.ps1 dot-source this
    file, so all of them build this checkout with the same Gradle flags, into
    the same folders, for the same unit.

    Two habits made the loop on this PC slower than the build itself, and both
    are undone here:

    * A build folder of one's own. An init script (-I) used to move buildDir
      into an agent's scratchpad, so every agent, and every wiped scratchpad,
      recompiled all of :app from scratch (2m30s) even when nothing changed.
      These scripts always use the module's own build/ (the default), so an
      unchanged module is up to date for whoever builds next on this PC.
    * Throwing the build cache away. --no-build-cache discards the task outputs
      Gradle keeps; with the cache on (org.gradle.caching, gradle.properties) a
      second checkout, or a build/ that was just deleted, gets its Kotlin and
      resource tasks handed back instead of redone.
    * The APK the packaging task finds. It patches that zip in place, so a dex
      change leaves the bytes of the entries it replaced behind: 115 MB of APK
      becomes a 139 MB file with the same content. Reset-StaleApk deletes it
      first, which costs about a second and gives a tight file to install.

    Memory is the other limit: this PC also runs ComfyUI, VS Code and the other
    agents' daemons, so the Gradle daemon is held at -Xmx1280m with at most two
    workers, while CI keeps the 4 GB from gradle.properties.

    Left alone on purpose: the JDK (daemon JVM criteria pick Java 21, see
    gradle/gradle-daemon-jvm.properties), the SDK levels, the signing keys and
    everything CI builds.
#>

$ErrorActionPreference = 'Stop'

# ---------------------------------------------------------------- the checkout

# This file sits next to gradlew.bat, so it is the Gradle root whatever folder
# the script was started from.
$AstraRoot = $PSScriptRoot
$Gradlew = Join-Path $AstraRoot 'gradlew.bat'

# ---------------------------------------------------------------- the unit

# The head unit the APKs are made for: QF001 K706, UIS7862A, Android 10, and
# ro.product.cpu.abilist says arm64-v8a. Its wireless adb address comes from the
# router's DHCP, so it moves: ASTRA_UNIT_SERIAL (or -Serial) is the way to point
# a script at the address the unit has today.
$UnitSerial = if ($env:ASTRA_UNIT_SERIAL) { $env:ASTRA_UNIT_SERIAL } else { '192.168.2.25:5555' }
$UnitAbi = 'arm64-v8a'
$LauncherPackage = 'com.astra.dash'
$LauncherActivity = 'com.astra.dash/com.openauto.dash.MainActivity'

# ---------------------------------------------------------------- gradle

function Get-AstraGradleArgs {
    # One argument per -D: everything after the '=' is the daemon's JVM
    # arguments, so it has to stay a single token for Gradle to read it.
    @(
        '-Dorg.gradle.jvmargs=-Xmx1280m'
        '-Dorg.gradle.workers.max=2'
        '--console=plain'
    )
}

function Invoke-AstraGradle {
    <#
        Runs gradlew for the given tasks, with the shared flags, and reports how
        long it took. A failing build ends the script with Gradle's exit code.
    #>
    param(
        [Parameter(Mandatory = $true)][string[]]$Arguments,
        [string]$Label = 'build'
    )

    $all = @(Get-AstraGradleArgs) + @($Arguments)
    Write-Host ''
    Write-Host "gradlew $($all -join ' ')" -ForegroundColor DarkGray

    $watch = [Diagnostics.Stopwatch]::StartNew()
    Push-Location -LiteralPath $AstraRoot
    try {
        & $Gradlew @all
        $code = $LASTEXITCODE
    } finally {
        Pop-Location
        $watch.Stop()
    }

    if ($code -ne 0) {
        Write-Host ("{0} failed: exit {1} after {2:N1} s." -f $Label, $code, $watch.Elapsed.TotalSeconds) -ForegroundColor Red
        exit $code
    }
    Write-Host ("{0}: {1:N1} s" -f $Label, $watch.Elapsed.TotalSeconds) -ForegroundColor Green
}

function Reset-ModuleBuildDirs {
    <#
        -Clean: delete every module's build/, the state a fresh clone is in.
        Android's own clean task only empties the module you name, and a stale
        neighbour is exactly what makes a "clean" build look fast later.

        Only in a checkout nobody else is building in: this deletes build
        folders other agents may be using at this minute.
    #>
    $android = Join-Path $AstraRoot 'android'
    # Remove-Item's progress bar writes thousands of lines when the output is
    # redirected to a log; the paths printed here are the record.
    $progress = $ProgressPreference
    $ProgressPreference = 'SilentlyContinue'
    try {
        Get-ChildItem -LiteralPath $android -Directory | ForEach-Object {
            $dir = Join-Path $_.FullName 'build'
            if (Test-Path -LiteralPath $dir) {
                Write-Host "clean: $dir" -ForegroundColor DarkGray
                Remove-Item -LiteralPath $dir -Recurse -Force
            }
        }
    } finally {
        $ProgressPreference = $progress
    }
}


# ---------------------------------------------------------------- output

function Get-AstraApk {
    <#
        The newest APK of one module, or $null when that module was not built.
        AGP names the folder after the module (android\astra-launcher) and the
        file after the project and flavor (app-github-debug.apk).
    #>
    param(
        [Parameter(Mandatory = $true)][string]$Module,
        [string]$Edition = 'github'
    )

    $dir = Join-Path $AstraRoot "android\$Module\build\outputs\apk\$Edition\debug"
    if (-not (Test-Path -LiteralPath $dir)) { return $null }
    Get-ChildItem -LiteralPath $dir -Filter '*.apk' |
        Sort-Object LastWriteTime -Descending |
        Select-Object -First 1
}

function Reset-StaleApk {
    <#
        Deletes the APK the previous build left, so the packaging task writes a
        new one instead of updating it in place.

        packageGithubDebug patches the zip it finds: the entries that changed
        are appended and the old bytes stay as dead space. One dex change turns
        the 115 MB arm64 APK into a 139 MB file with the same content, and the
        4-ABI APKs agents installed read 172-188 MB for the same reason. A
        missing APK makes the task run again (about a second, or a restore from
        the build cache) and the file it writes is tight.
    #>
    param(
        [Parameter(Mandatory = $true)][string]$Module,
        [string]$Edition = 'github'
    )

    $dir = Join-Path $AstraRoot "android\$Module\build\outputs\apk\$Edition\debug"
    if (-not (Test-Path -LiteralPath $dir)) { return }

    Get-ChildItem -LiteralPath $dir -Filter '*.apk' | ForEach-Object {
        Write-Host ("stale: {0} ({1:N1} MB) - repackaged" -f $_.Name, ($_.Length / 1MB)) -ForegroundColor DarkGray
        Remove-Item -LiteralPath $_.FullName -Force
    }
}

function Get-ApkAbis {
    # The ABI folders in the APK (lib/arm64-v8a/...), read from the zip index.
    param([Parameter(Mandatory = $true)][string]$Path)

    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $zip = [IO.Compression.ZipFile]::OpenRead($Path)
    try {
        @($zip.Entries |
            ForEach-Object { [regex]::Match($_.FullName, '^lib/([^/]+)/').Groups[1].Value } |
            Where-Object { $_ } |
            Sort-Object -Unique)
    } finally {
        $zip.Dispose()
    }
}

function Show-AstraApk {
    <#
        Prints where the APK is, how big it is and which ABIs it carries, and
        hands it back so the caller can install it.
    #>
    param([Parameter(Mandatory = $true)][System.IO.FileInfo]$Apk)

    Write-Host ''
    Write-Host ("APK  {0}" -f $Apk.FullName) -ForegroundColor Cyan
    Write-Host ("     {0:N1} MB, ABI {1}" -f ($Apk.Length / 1MB), ((Get-ApkAbis -Path $Apk.FullName) -join ', ')) -ForegroundColor Cyan
    return $Apk
}

# ---------------------------------------------------------------- adb

# ---------------------------------------------------------------- the unit lock

# PA's AgentChat.md rule 2: before anything that restarts Astra on the unit, read
# unit.lock next to it; if another agent holds it and its 'until' has not passed,
# wait and ask there; otherwise write holder | action | since HH:MM | until HH:MM,
# do it, and empty the file again.
$UnitLock = if ($env:ASTRA_UNIT_LOCK) { $env:ASTRA_UNIT_LOCK } else { 'C:\Users\denny\Documents\Project Astra\unit.lock' }

function Enter-UnitLock {
    <#
        Takes the lock, or stops the script when another agent still holds it.
        Returns $true only when this call wrote the file, so the caller knows
        whether it has to empty it again.
    #>
    param(
        [string]$Path = $UnitLock,
        [string]$Holder = 'Cline',
        [Parameter(Mandatory = $true)][string]$Action,
        [int]$Minutes = 10
    )

    if (-not (Test-Path -LiteralPath $Path)) {
        Write-Host "No unit lock at $Path - installing without taking it (ASTRA_UNIT_LOCK points elsewhere)." -ForegroundColor DarkYellow
        return $false
    }

    $held = ((Get-Content -LiteralPath $Path) -join "`n") -replace "`r", ''
    $held = $held.Trim()
    if ($held) {
        $parts = @($held -split '\|' | ForEach-Object { $_.Trim() })
        $other = $parts[0]
        # 'until HH:MM', the last field of the line the other agent wrote.
        $until = $parts[-1] -replace '^until\s+', ''
        $live = $true
        if ($until -match '^(\d{1,2}):(\d{2})$') {
            $when = (Get-Date).Date.AddHours([int]$Matches[1]).AddMinutes([int]$Matches[2])
            $live = (Get-Date) -lt $when
        }
        if ($live -and $other -and $other -ne $Holder) {
            Write-Host "The unit is locked: $held" -ForegroundColor Yellow
            Write-Host 'Wait for their "unit free" in PA\AgentChat.md, or ask there. Nothing was changed on the unit.' -ForegroundColor Yellow
            exit 1
        }
        if ($live) { Write-Host "The unit lock says '$held' - taking it again." -ForegroundColor DarkGray }
        else { Write-Host "The unit lock expired: $held" -ForegroundColor DarkGray }
    }

    $now = Get-Date
    $line = '{0} | {1} | since {2:HH:mm} | until {3:HH:mm}' -f $Holder, $Action, $now, $now.AddMinutes($Minutes)
    Set-Content -LiteralPath $Path -Value $line -Encoding utf8
    Write-Host "unit.lock: $line" -ForegroundColor DarkGray
    return $true
}

function Exit-UnitLock {
    # Empties the lock file, and only when this script wrote it.
    param(
        [string]$Path = $UnitLock,
        [bool]$Taken = $false
    )

    if (-not $Taken) { return }
    Set-Content -LiteralPath $Path -Value '' -Encoding utf8 -NoNewline
    Write-Host 'unit.lock: released (empty).' -ForegroundColor DarkGray
}

function Get-Adb {
    <#
        platform-tools of the SDK the emulator script uses: ANDROID_SDK_ROOT,
        ANDROID_HOME, else the default install folder.
    #>
    $candidates = @(
        $env:ANDROID_SDK_ROOT,
        $env:ANDROID_HOME,
        (Join-Path $env:LOCALAPPDATA 'Android\Sdk')
    ) | Where-Object { $_ -and (Test-Path (Join-Path $_ 'platform-tools\adb.exe')) }
    $sdk = $candidates | Select-Object -First 1
    if (-not $sdk) {
        throw 'No Android SDK with platform-tools found. Set ANDROID_SDK_ROOT (Android Studio: Settings -> Languages & Frameworks -> Android SDK).'
    }
    Join-Path $sdk 'platform-tools\adb.exe'
}

function Show-AdbDevices {
    <#
        Who adb can see, with the two properties that decide whether an APK fits:
        the model and the ABI list. Printed when the unit is not where the script
        looked, so the right -Serial is one copy away.
    #>
    param([Parameter(Mandatory = $true)][string]$Adb)

    $attached = @(& $Adb devices) | Where-Object { $_ -match '\sdevice$' }
    if (-not $attached) {
        Write-Host '  adb sees no device at all.' -ForegroundColor Yellow
        return
    }
    foreach ($line in $attached) {
        $serial = ($line -split '\s+')[0]
        $model = ((& $Adb -s $serial shell getprop ro.product.model 2>$null) -join ' ').Trim()
        $abi = ((& $Adb -s $serial shell getprop ro.product.cpu.abilist 2>$null) -join ' ').Trim()
        Write-Host ("  -Serial {0}   ({1}, {2})" -f $serial, $model, $abi) -ForegroundColor Yellow
    }
}

function Connect-Unit {
    <#
        The unit answers on its wireless adb address, or is already listed. Says
        so plainly instead of letting the install fail on "no devices", and lists
        what adb does see: the address is DHCP, the serial is not.
    #>
    param(
        [Parameter(Mandatory = $true)][string]$Adb,
        [string]$Serial = $UnitSerial
    )

    $listed = @(& $Adb devices) -join "`n"
    if ($listed -match [regex]::Escape($Serial) + '\s+device') { return }

    Write-Host "Connecting to $Serial ..." -ForegroundColor DarkGray
    $connect = (& $Adb connect $Serial 2>&1) -join ' '
    Write-Host "  $connect" -ForegroundColor DarkGray

    # adb connect answers 'connected' or 'already connected' either way, so the
    # state of the device is what decides.
    $state = ((& $Adb -s $Serial get-state 2>&1) -join ' ').Trim()
    if ($state -eq 'device') { return }

    Write-Host "The unit is not there: $Serial is '$state'." -ForegroundColor Yellow
    Write-Host 'Is wireless adb on, and is the unit on this network? adb can see:' -ForegroundColor Yellow
    Show-AdbDevices -Adb $Adb
    Write-Host 'Pass -Serial with one of those, or set ASTRA_UNIT_SERIAL.' -ForegroundColor Yellow
    exit 1
}
