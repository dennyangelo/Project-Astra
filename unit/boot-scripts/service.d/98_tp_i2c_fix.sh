#!/system/bin/sh
# Makes the Techpoint AHD decoder reachable for the built-in "Armin" tp9950
# driver, and keeps the Unisoc camera HAL able to open camera 1.
#
# Root cause measured on this unit (QF001 / ROCO vertical 768x1024, UIS7862S):
#   The device tree is the generic Unisoc MIPI-sensor variant, so sprd_sensor
#   owns the camera pins and probes with the decoder held in reset:
#       gpio-169 reset-gpios (sensor-main, i2c-1) -> out lo
#       gpio-172 reset-gpios (sensor-sub,  i2c-0) -> out lo
#       gpio-168 power-down-gpios                 -> out hi
#   The only decoder on the board is a Techpoint TP2850 (chip ID 0xfe=0x28,
#   0xff=0x50) on i2c-0 address 0x44.  While reset is low it does not ACK at
#   all, so every transfer of the TP driver returns -EIO (-5), the driver logs
#   "Read: brightness=-1 contrast=-1 saturation=-1" and both cameras show
#   "NO SIGNAL!".
#
#   A/B proof, same command (i2cget -y 0 0x44 0xfe):
#       reset low  (boot state) -> "i2c_read_byte: I/O error" / brightness=-1
#       reset high (this script)-> "0x28"                    / brightness=16
#
#   The pins cannot be driven while sprd_sensor owns them (gpio export silently
#   fails), so they are unbound first.  Afterwards they are bound again: the
#   pins keep the values written here and the HAL needs sensor_sub present,
#   otherwise opening camera 1 fails with -38 (Function not implemented).
#
# WARNING: writing is_cam_mode=4 panics this kernel - only 0,1,2,3,5,6,7 are safe.
#
# Undo with a plain reboot, or by hand:
#   echo 1-0020 > /sys/bus/i2c/drivers/sensor_main/bind
#   echo 0-0020 > /sys/bus/i2c/drivers/sensor_sub/bind

until [ "$(getprop sys.boot_completed)" = "1" ]; do
    sleep 2
done
sleep 5

LOG=/data/local/tmp/tp_i2c_fix.log
: > "$LOG"

TP=/sys/class/tp9950_class/tp9950_class_dev

unbind_all() {
    for spec in sensor_main:1-0020 sensor_sub:0-0020; do
        d=${spec%%:*}; c=${spec##*:}
        [ -e "/sys/bus/i2c/devices/$c/driver" ] &&
            echo "$c" > "/sys/bus/i2c/drivers/$d/unbind" 2>/dev/null &&
            echo "unbound $c from $d" >> "$LOG"
    done
}

bind_all() {
    for spec in sensor_main:1-0020 sensor_sub:0-0020; do
        d=${spec%%:*}; c=${spec##*:}
        [ -e "/sys/bus/i2c/devices/$c" ] || continue
        [ -e "/sys/bus/i2c/devices/$c/driver" ] && continue
        echo "$c" > "/sys/bus/i2c/drivers/$d/bind" 2>/dev/null &&
            echo "bound $c to $d" >> "$LOG"
    done
}

set_gpio() {
    g="$1"; v="$2"
    [ -d "/sys/class/gpio/gpio$g" ] || echo "$g" > /sys/class/gpio/export 2>/dev/null
    [ -d "/sys/class/gpio/gpio$g" ] || { echo "gpio$g missing" >> "$LOG"; return 1; }
    echo out > "/sys/class/gpio/gpio$g/direction" 2>/dev/null
    echo "$v" > "/sys/class/gpio/gpio$g/value" 2>/dev/null
    echo "gpio$g=$v" >> "$LOG"
}

unexport_gpios() {
    for g in 168 169 172; do
        [ -d "/sys/class/gpio/gpio$g" ] && echo "$g" > /sys/class/gpio/unexport 2>/dev/null
    done
}

pins_released() {
    grep -q 'gpio-169 .* out hi' /sys/kernel/debug/gpio 2>/dev/null &&
        grep -q 'gpio-172 .* out hi' /sys/kernel/debug/gpio 2>/dev/null
}

# the driver must be able to talk to the decoder: brightness read back = written
driver_ok() {
    echo 16 > "$TP/brightness" 2>/dev/null
    sleep 1
    dmesg | grep 'Read: brightness=16' >/dev/null 2>&1
}

try_fix() {
    unbind_all
    sleep 1
    set_gpio 168 0 || return 1
    set_gpio 169 1 || return 1
    set_gpio 172 1 || return 1
    sleep 1

    for c in tp9950 tp2815; do
        f="/sys/class/${c}_class/${c}_class_dev/cam_power"
        [ -w "$f" ] && echo 1 > "$f" 2>/dev/null
    done
    sleep 1

    if command -v i2cget >/dev/null 2>&1; then
        id=$(i2cget -y 0 0x44 0xfe 2>&1)
        echo "i2cget 0 0x44 0xfe -> $id" >> "$LOG"
        case "$id" in
            0x*) ;;
            *) return 1 ;;
        esac
    fi

    # hand the pins back to sprd_sensor, values must stay as written
    unexport_gpios
    sleep 1
    bind_all
    sleep 1
    pins_released || { echo "pins changed after bind - retrying" >> "$LOG"; return 1; }
    driver_ok || { echo "driver cannot read decoder after bind - retrying" >> "$LOG"; return 1; }
    return 0
}

fix_with_retries() {
    i=0
    while [ $i -lt "$1" ]; do
        if try_fix; then
            echo "$(date +%H:%M:%S) OK after $i retries" >> "$LOG"
            return 0
        fi
        i=$((i + 1))
        echo "retry $i" >> "$LOG"
        sleep 3
    done
    echo "$(date +%H:%M:%S) gave up - decoder still not answering" >> "$LOG"
    return 1
}

# "once" = only the fix, no watchdog (for running it by hand)
fix_with_retries 20
[ "$1" = "once" ] && exit 0

# Watchdog: closing camera 1 (sensor_sub) makes the camera HAL pull the
# decoder's reset pin (gpio-172) low again, after which the rear camera stays
# "NO SIGNAL" until a reboot.  Re-release it, but only when no app has a camera
# open (never unbind under an open camera) and the pin was low on two checks in
# a row (not a transient during an open/close sequence).
reset_low() {
    grep -qE 'gpio-1(69|72) .* out lo' /sys/kernel/debug/gpio 2>/dev/null
}
no_camera_open() {
    [ "$(dumpsys media.camera 2>/dev/null | grep -A1 'Active Camera Clients' | tail -1)" = "[]" ]
}
low=0
while true; do
    sleep 3
    if reset_low && no_camera_open; then
        low=$((low + 1))
    else
        low=0
    fi
    if [ $low -ge 2 ]; then
        echo "$(date +%H:%M:%S) watchdog: decoder back in reset, releasing" >> "$LOG"
        fix_with_retries 5
        low=0
    fi
done
