# Names the MTC (Microntek / HCT) family through the debug override and installs the fake firmware
# for its broadcast relay; Astra is restarted. See README.md.
param([string]$Serial)
$ErrorActionPreference = "Stop"
. "$PSScriptRoot\_device.ps1"
$app = Get-AstraPackage
if (-not $app) { throw 'Astra is not installed on the emulator: run tools\emulator\unit.ps1 install first.' }
$root = Resolve-Path "$PSScriptRoot\..\.."
Push-Location $root
try {
    adb root | Out-Null
    adb wait-for-device
    & .\gradlew.bat :fakeunit:installDebug -q
    adb shell "setprop persist.dashwheel.family MTC"
    adb shell am force-stop $app
    adb shell "am start -a android.intent.action.MAIN -c android.intent.category.HOME $app" | Out-Null
    Write-Host "MTC unit. Try:"
    Write-Host "  adb shell am broadcast -a com.microntek.irkeyDown --ei keyCode 273"
    Write-Host "  adb shell am broadcast -a com.microntek.bootcheck --es class poweroff"
    Write-Host "  adb shell am broadcast -a com.openauto.fakeunit.PUSH --es action com.microntek.sync --es extra syncdata --es hex '00 39 0A 1C 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00'"
} finally {
    Pop-Location
}
