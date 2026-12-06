<#
.SYNOPSIS
    Builds Astra Apps (:apps): the app list, usage measuring and switch-off for the head unit.

.EXAMPLE
    .\build_apps.ps1          # debug APK + JVM unit tests
    .\install_unit.ps1 -Apk android\astra-apps\build\outputs\apk\debug\apps-debug.apk
#>
[CmdletBinding()]
param([string[]]$GradleArgs)

. (Join-Path $PSScriptRoot 'build_common.ps1')

$tasks = @(':apps:assembleDebug', ':apps:testDebugUnitTest')
if ($GradleArgs) { $tasks += $GradleArgs }
Invoke-AstraGradle -Arguments $tasks -Label 'apps (debug)'

$dir = Join-Path $AstraRoot 'android\astra-apps\build\outputs\apk\debug'
Get-ChildItem -LiteralPath $dir -Filter '*.apk' | Sort-Object LastWriteTime -Descending | Select-Object -First 1 |
    ForEach-Object { Write-Host "APK  $($_.FullName)  $([math]::Round($_.Length / 1MB, 1)) MB" }
