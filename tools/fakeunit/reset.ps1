# Back to plain Android: the fake firmware uninstalled, every fake property cleared, Astra restarted.
param([string]$Serial)
$ErrorActionPreference = "Continue"
. "$PSScriptRoot\_device.ps1"
$app = Get-AstraPackage
adb root | Out-Null
adb wait-for-device
adb uninstall com.syu.ms | Out-Null
adb shell "setprop persist.dashwheel.family ''; setprop persist.dashwheel.fytkeys ''; setprop sys.qf.is.acc.on ''; setprop sys.carlink.type ''"
if ($app) {
    adb shell am force-stop $app
    adb shell "am start -a android.intent.action.MAIN -c android.intent.category.HOME $app" | Out-Null
}
Write-Host "Plain Android again (ro.fyt.* stay set until the emulator reboots)."
