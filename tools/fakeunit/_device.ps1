# Shared by the scripts in this folder; dot-source it, optionally after setting
# $Serial. Finds adb (it is not always on PATH), picks the emulator as the
# device to talk to, and finds the installed Astra.

$adbCommand = Get-Command adb -ErrorAction SilentlyContinue
if (-not $adbCommand) {
    $sdkAdb = Join-Path $env:LOCALAPPDATA 'Android\Sdk\platform-tools\adb.exe'
    if (-not (Test-Path $sdkAdb)) {
        throw 'adb is neither on PATH nor in %LOCALAPPDATA%\Android\Sdk\platform-tools. Install the platform-tools, or add them to PATH.'
    }
    Set-Alias -Name adb -Value $sdkAdb -Scope Global
    Write-Host "adb: $sdkAdb" -ForegroundColor DarkGray
}

# The fake firmware belongs on the emulator, never on the unit that may be on
# adb over Wi-Fi at the same time: -Serial names a device, ANDROID_SERIAL rules,
# else the first emulator wins.
if ($Serial) {
    $env:ANDROID_SERIAL = $Serial
} elseif (-not $env:ANDROID_SERIAL) {
    $emulator = @(adb devices) | Select-String -Pattern '^(emulator-\d+)\s+device'
    if ($emulator) { $env:ANDROID_SERIAL = $emulator.Matches[0].Groups[1].Value }
}
if (-not $env:ANDROID_SERIAL) {
    Write-Host 'No emulator is running: start one with tools\emulator\unit.ps1 boot.' -ForegroundColor Yellow
}

function Get-AstraPackage {
    # githubDebug installs as com.astra.dash, the Play edition as
    # com.dashwheel.app; an older build called itself com.openauto.dash.
    foreach ($candidate in @('com.astra.dash', 'com.openauto.dash', 'com.dashwheel.app')) {
        $found = (adb shell pm list packages $candidate) -join ''
        if ($found -match [regex]::Escape($candidate)) { return $candidate }
    }
    return $null
}
