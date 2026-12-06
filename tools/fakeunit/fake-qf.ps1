# Makes the emulator look like a QF unit (the K706's firmware) to the detector: the ignition
# property set, the family override cleared, Astra restarted. Its binders are not faked,
# so only the detection and the ignition broadcasts can be tried. See README.md.
param([string]$Serial)
$ErrorActionPreference = "Stop"
. "$PSScriptRoot\_device.ps1"
$app = Get-AstraPackage
if (-not $app) { throw 'Astra is not installed on the emulator: run tools\emulator\unit.ps1 install first.' }
adb root | Out-Null
adb wait-for-device
adb shell "setprop sys.qf.is.acc.on true; setprop persist.dashwheel.family ''"
adb shell am force-stop $app
adb shell "am start -a android.intent.action.MAIN -c android.intent.category.HOME $app" | Out-Null
Write-Host "QF unit: ignition off with  adb shell am broadcast -a com.qf.action.ACC_OFF  and on with  -a com.qf.action.ACC_ON"
