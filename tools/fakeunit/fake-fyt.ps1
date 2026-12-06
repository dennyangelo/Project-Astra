# Turns the emulator into an FYT head unit: installs the fake firmware (as com.syu.ms),
# sets the properties the detector reads, and restarts Astra. See README.md.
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
    # ro.* can only be set once per boot (and only as root); the package alone names FYT anyway.
    adb shell "setprop ro.fyt.platform uis7862 2>/dev/null; setprop ro.build.fytmanufacturer 31 2>/dev/null; setprop sys.carlink.type 0; setprop persist.dashwheel.family ''"
    adb shell am force-stop $app
    adb shell "am start -a android.intent.action.MAIN -c android.intent.category.HOME $app" | Out-Null
    Write-Host "FYT unit: watch with  adb logcat -s UnitPlatform FytToolkit FytCanbus FytPhone FakeFirmware"
    Write-Host "Wheel keys through the fake:  adb shell setprop persist.dashwheel.fytkeys 1  then restart Astra"
} finally {
    Pop-Location
}
