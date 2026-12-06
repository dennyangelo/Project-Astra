<#
.SYNOPSIS
    Builds the Astra launcher APK (:app) for the head unit.

.DESCRIPTION
    One command for the launcher, with the module's own build/ and the build
    cache, so a build after a small change is seconds and an unchanged tree is
    a no-op. Reads its flags from build_common.ps1.

    The APK holds what the unit asks for: arm64-v8a only (ro.product.cpu.abilist
    of the QF001 K706), 115 MB instead of the 188 MB the four ABIs MapLibre and
    Filament ship made of it, on every install over Wi-Fi. -Abis '' builds all
    four again, for an emulator or a different unit.

.EXAMPLE
    .\build_launcher.ps1                 # github edition, arm64-v8a, debug
    .\build_launcher.ps1 -Abis ''        # every ABI (emulator, other hardware)
    .\build_launcher.ps1 -Tests          # also the JVM unit tests
    .\build_launcher.ps1 -Clean          # every module's build/ deleted first
    .\build_launcher.ps1 -KeepApk        # keep the APK the last build made
    .\build_launcher.ps1 -Edition play   # the Google Play edition

.NOTES
    -Clean deletes android\*\build for all modules: only when nobody else on
    this PC is building in this checkout.
#>
[CmdletBinding()]
param(
    [ValidateSet('github', 'play')][string]$Edition = 'github',
    [string]$Abis = 'arm64-v8a',
    [switch]$Tests,
    [switch]$Clean,
    [switch]$KeepApk,
    [string[]]$GradleArgs
)

. (Join-Path $PSScriptRoot 'build_common.ps1')

# The flavor in a task name: github -> Github, play -> Play.
$flavor = $Edition.Substring(0, 1).ToUpper() + $Edition.Substring(1)

if ($Clean) { Reset-ModuleBuildDirs }
# The APK is the thing that gets installed, so it is written fresh: an APK the
# packaging task finds is patched in place and keeps dead space.
if (-not $KeepApk) { Reset-StaleApk -Module 'astra-launcher' -Edition $Edition }

$tasks = @(":app:assemble${flavor}Debug")
if ($Tests) { $tasks += ":app:test${flavor}DebugUnitTest" }
# PastraAbis only exists when an ABI list is asked for: without it the debug
# build keeps every ABI, exactly as before.
if ($Abis) { $tasks += "-PastraAbis=$Abis" }
if ($GradleArgs) { $tasks += $GradleArgs }

Invoke-AstraGradle -Arguments $tasks -Label "app ($Edition debug)"

$apk = Get-AstraApk -Module 'astra-launcher' -Edition $Edition
if ($apk) { Show-AstraApk -Apk $apk | Out-Null }
