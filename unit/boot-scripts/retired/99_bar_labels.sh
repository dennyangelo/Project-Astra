#!/system/bin/sh
# Keeps the SystemUI bar captions (Wi-Fi SSID + Bluetooth device name) and the
# 16px bluetooth rune alive.
#
# com.qf.barlabels draws those captions - and the bluetooth rune, which the
# framework can only render at its intrinsic 16x26 - in an overlay window on top
# of the status bar.  Its own BOOT_COMPLETED / MY_PACKAGE_REPLACED receivers never
# run on this ROM: the sprdpower PowerConfig of system_server drops every
# broadcast to a third-party package ("in apppowerconfig autolaunch black
# list").  Root is not subject to that list, so the service is started from here
# instead.
#
# Safe to re-run: the service is a no-op when it is already running.

until [ "$(getprop sys.boot_completed)" = "1" ]; do
    sleep 2
done
sleep 8

# the overlay needs "display over other apps"; idempotent
appops set com.qf.barlabels SYSTEM_ALERT_WINDOW allow >/dev/null 2>&1 || true

# The captions of the bar (Wi-Fi SSID + Bluetooth device name) are drawn by
# com.qf.barlabels in the 20px strip directly under the status bar.  Only the
# "cast" status icon is blacklisted (a live cast icon would push the wifi glyph
# out of the corner); the bluetooth rune stays in the bar, where SystemUI draws
# it, and this app only adds its device name underneath.  Only touches SystemUI
# when the value actually changes, so a normal boot does not flash the bar.
cur=$(settings get secure icon_blacklist 2>/dev/null)
[ "$cur" = "null" ] && cur=""
want=""
for part in $(echo "$cur" | tr ',' ' '); do
    [ "$part" = "bluetooth" ] && continue
    want="${want:+$want,}$part"
done
case ",$want," in *,cast,*) ;; *) want="${want:+$want,}cast" ;; esac
if [ "$want" != "$cur" ]; then
    settings put secure icon_blacklist "$want"
    killall com.android.systemui >/dev/null 2>&1 || true
    sleep 6
fi

# WifiInfo.getSSID() is redacted without location access, and this app is in the
# background by design, so it needs the background flavour as well.
pm grant com.qf.barlabels android.permission.ACCESS_FINE_LOCATION >/dev/null 2>&1 || true
pm grant com.qf.barlabels android.permission.ACCESS_COARSE_LOCATION >/dev/null 2>&1 || true
pm grant com.qf.barlabels android.permission.ACCESS_BACKGROUND_LOCATION >/dev/null 2>&1 || true

start_labels() {
    am start-foreground-service -n com.qf.barlabels/.BarLabelsService >/dev/null 2>&1 \
        || am startservice -n com.qf.barlabels/.BarLabelsService >/dev/null 2>&1 \
        || true
}

start_labels

# the window dies with the process, so put it back if Android ever kills it
while true; do
    sleep 60
    if ! pidof com.qf.barlabels >/dev/null 2>&1; then
        start_labels
    fi
done
