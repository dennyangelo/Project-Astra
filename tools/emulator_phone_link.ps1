# Keeps Astra Link working between the Astra emulator and a real phone.
#
# The emulator reaches the phone through this PC: it dials 10.0.2.2:47810 (the PC), and an adb
# forward sends that on to port 47810 on the phone, where Astra Link listens. The forward goes
# away whenever the phone reconnects to adb (Wi-Fi debugging drops, the cable is plugged in), and
# then the emulator times out. This puts it back every few seconds, to whichever connected phone
# has Astra Link listening (or to -Serial when given).
#
#   ./tools/emulator_phone_link.ps1                 # any phone with Astra Link listening
#   ./tools/emulator_phone_link.ps1 -Serial 39261FDJG000W1
param(
    [string]$Serial = '',
    [int]$Port = 47810,
    [int]$EverySeconds = 5,
    [string]$Adb = ''
)

if (-not $Adb) {
    $Adb = (Get-Command adb -ErrorAction SilentlyContinue).Source
    if (-not $Adb) { $Adb = "$env:USERPROFILE\Downloads\scrcpy-win64-v5.0.1\adb.exe" }
}

function Get-Phones {
    & $Adb devices | Select-Object -Skip 1 | ForEach-Object {
        $p = $_ -split "\s+"
        if ($p.Length -ge 2 -and $p[1] -eq 'device' -and $p[0] -notlike 'emulator-*') { $p[0] }
    }
}

function Test-Listening([string]$s) {
    $out = & $Adb -s $s shell "ss -ltn 2>/dev/null || netstat -ltn 2>/dev/null" 2>$null
    return [bool]($out | Select-String -Pattern ":$Port\b")
}

$last = ''
Write-Host "Astra Link forward: PC :$Port -> phone :$Port (every $EverySeconds s, Ctrl+C to stop)"
while ($true) {
    # A forward that is there is left alone (setting it again would cut the open link); only a
    # missing one, or one to another phone than -Serial, is set.
    $current = & $Adb forward --list | Select-String -Pattern "tcp:$Port tcp:$Port"
    $alive = $current -and ((Get-Phones) -contains ($current.ToString() -split ' ')[0])
    if ($alive -and (-not $Serial -or $current.ToString() -like "$Serial *")) { Start-Sleep -Seconds $EverySeconds; continue }
    $target = ''
    if ($Serial) { $target = $Serial }
    else { $target = Get-Phones | Where-Object { Test-Listening $_ } | Select-Object -First 1 }
    if ($target) {
        & $Adb -s $target forward "tcp:$Port" "tcp:$Port" | Out-Null
        if ($target -ne $last) { Write-Host "$(Get-Date -Format HH:mm:ss) forwarding to $target" }
        $last = $target
    }
    Start-Sleep -Seconds $EverySeconds
}
