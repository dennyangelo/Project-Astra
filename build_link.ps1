<#
.SYNOPSIS
    Builds the Astra Link APK (:companion) for the phone.

.DESCRIPTION
    The same loop as build_launcher.ps1, for the phone app: the module's own
    build/ and the build cache, so an unchanged tree is a no-op.

    Astra Link ships arm64-v8a in this build too (LiteRT and the camera stack
    bring the four ABIs otherwise). -Abis '' keeps every ABI for an x86_64
    emulator phone.

.EXAMPLE
    .\build_link.ps1                     # github edition, arm64-v8a, debug
    .\build_link.ps1 -Abis ''            # every ABI (emulator)
    .\build_link.ps1 -Tests              # also the JVM unit tests
    .\build_link.ps1 -Clean              # every module's build/ deleted first
    .\build_link.ps1 -KeepApk            # keep the APK the last build made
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

$flavor = $Edition.Substring(0, 1).ToUpper() + $Edition.Substring(1)

if ($Clean) { Reset-ModuleBuildDirs }
if (-not $KeepApk) { Reset-StaleApk -Module 'astra-link' -Edition $Edition }

$tasks = @(":companion:assemble${flavor}Debug")
if ($Tests) { $tasks += ":companion:test${flavor}DebugUnitTest" }
if ($Abis) { $tasks += "-PastraAbis=$Abis" }
if ($GradleArgs) { $tasks += $GradleArgs }

Invoke-AstraGradle -Arguments $tasks -Label "companion ($Edition debug)"

$apk = Get-AstraApk -Module 'astra-link' -Edition $Edition
if ($apk) { Show-AstraApk -Apk $apk | Out-Null }
