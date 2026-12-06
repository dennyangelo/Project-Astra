#!/system/bin/sh
# Astra Herstel: checks (mode "check") or repairs (mode "fix") everything a QF
# project.zip from a USB stick, or a firmware flash, can undo on this unit.
# Output lines:  OK|text   FOUT|text   INFO|text   REBOOT|1
# Runs as root (su). Never deletes: anything removed is moved to a backup folder.

MODE="${1:-check}"
ASSETS="${2:-}"
P=/data/QF/protect_dir/project
BK=/data/local/tmp/astra_herstel_$(date +%Y%m%d_%H%M%S)
REBOOT=0

ok()   { echo "OK|$*"; }
bad()  { echo "FOUT|$*"; }
info() { echo "INFO|$*"; }
fixing() { [ "$MODE" = fix ]; }

backup() {   # backup <path> <subdir>
    mkdir -p "$BK/$2" && mv "$1" "$BK/$2/" && info "verplaatst naar $BK/$2: $(basename "$1")"
}

# ---------- 1. project folder: only etc/ and manual/ belong there ----------
extra=""
if [ -d "$P" ]; then
    for f in $(ls -A "$P"); do
        case "$f" in etc|manual) ;; *) extra="$extra $f" ;; esac
    done
    for f in $(ls -A "$P/etc" 2>/dev/null); do
        case "$f" in status_bar_height.config|navigation_bar_height.config) ;; *) extra="$extra etc/$f" ;; esac
    done
fi
if [ -z "$extra" ]; then
    ok "Geen restanten van een USB project.zip"
else
    bad "Restanten van USB project.zip:$extra"
    if fixing; then
        for f in $extra; do
            case "$f" in etc/*) backup "$P/$f" etc ;; *) backup "$P/$f" "" ;; esac
        done
        REBOOT=1
    fi
fi

# ---------- 2. bar heights (read by the firmware at boot) ----------
put_cfg() {  # put_cfg <file> <label> <content>
    cur=$(cat "$1" 2>/dev/null)
    if [ "$cur" = "$3" ]; then
        ok "$2"
    else
        bad "$2 klopt niet"
        if fixing; then
            mkdir -p "$P/etc"
            [ -f "$1" ] && cp "$1" "$BK.$(basename "$1")" 2>/dev/null
            printf '%s\n' "$3" > "$1"
            chown system:system "$1"; chmod 777 "$1"
            REBOOT=1
        fi
    fi
}
put_cfg "$P/etc/status_bar_height.config" "Statusbalk 65 px" \
"720x1280=0
1280x720=0
768x1024=65
1024x768=65"
put_cfg "$P/etc/navigation_bar_height.config" "Onderbalk 54 px" \
"768x1024=54
1024x768=54"

# ---------- 3. bottom bar app: the system version, no /data update ----------
nb=$(pm path com.qf.navigationbar 2>/dev/null)
case "$nb" in
    *"/data/app/"*)
        bad "Onderbalk-app heeft een (kapotte) update uit project.zip"
        fixing && pm uninstall com.qf.navigationbar >/dev/null 2>&1 && info "update verwijderd, systeemversie terug" && REBOOT=1
        ;;
    "") bad "Onderbalk-app ontbreekt" ;;
    *) ok "Onderbalk-app (systeemversie)" ;;
esac

# ---------- 4. LSPosed module + topbar overlay ----------
inst_if_missing() {  # inst_if_missing <pkg> <apk-in-assets> <label>
    if pm path "$1" >/dev/null 2>&1; then
        ok "$3 geinstalleerd"
    else
        bad "$3 ontbreekt"
        if fixing && [ -f "$ASSETS/$2" ]; then
            cp "$ASSETS/$2" /data/local/tmp/_herstel.apk
            pm install -r /data/local/tmp/_herstel.apk >/dev/null 2>&1 && info "$3 geinstalleerd" && REBOOT=1
            rm -f /data/local/tmp/_herstel.apk
        fi
    fi
}
inst_if_missing com.astra.systemui.motion AstraSystemUIMotion.apk "Astra balk-module (LSPosed)"
inst_if_missing com.qf.overlay.systemui.topbar overlay_systemui_topbar_full.apk "Statusbalk-ontwerp"

# ---------- 5. overlays enabled ----------
ovl=$(cmd overlay list 2>/dev/null)
off=""
for o in com.qf.overlay.systemui.topbar com.qf.overlay.systemui.red com.qf.overlay.systemui.smooth60 \
         com.qf.overlay.android.red com.qf.overlay.animations.smooth60 com.qf.overlay.navbar.compact \
         com.qf.overlay.carsettings.red com.qf.overlay.canbus.red; do
    echo "$ovl" | grep -q "\[ \] $o\$" && off="$off $o"
done
if [ -z "$off" ]; then
    ok "Rode thema-overlays aan"
else
    bad "Overlays uit:$off"
    if fixing; then
        for o in $off; do cmd overlay enable --user 0 "$o" >/dev/null 2>&1; done
        REBOOT=1
    fi
fi

# ---------- 6. companion app that duplicates the captions ----------
if pm path com.qf.barlabels >/dev/null 2>&1; then
    bad "Oude bar-labels app (dubbele WiFi-tekst)"
    if fixing; then
        pm uninstall com.qf.barlabels >/dev/null 2>&1
        a=$(settings get secure enabled_accessibility_services)
        a=$(echo "$a" | tr ':' '\n' | grep -v '^com.qf.barlabels/' | grep -v '^$' | tr '\n' ':' | sed 's/:$//')
        settings put secure enabled_accessibility_services "$a"
        info "bar-labels verwijderd"
    fi
else
    ok "Geen dubbele bar-labels app"
fi

# ---------- 7. system settings ----------
bl=$(settings get secure icon_blacklist)
need=""
for k in cast bluetooth wifi; do echo ",$bl," | grep -q ",$k," || need="$need $k"; done
if [ -z "$need" ]; then
    ok "Statusbalk-iconen (WiFi/BT met tekst)"
else
    bad "Statusbalk-iconen niet goed"
    if fixing; then
        nb2="$bl"; [ "$nb2" = null ] && nb2=""
        for k in $need; do nb2="${nb2:+$nb2,}$k"; done
        settings put secure icon_blacklist "$nb2"
    fi
fi

pc=$(settings get global policy_control)
if [ "$pc" = "immersive.status=*" ]; then
    ok "Apps fullscreen, statusbalk schuift in"
else
    bad "Fullscreen-instelling ($pc)"
    fixing && settings put global policy_control 'immersive.status=*'
fi

defaults_ok=1
for kv in astra_vis_style=1 astra_vis_top=1 astra_vis_mic=1 astra_vis_demo=0 astra_fx_motion=1 \
          astra_nav_hide_ms=5000 astra_nav_immersive=1 astra_edge_back=1 astra_edge_right=0; do
    k=${kv%%=*}; v=${kv#*=}
    if [ "$(settings get global $k)" = null ]; then
        defaults_ok=0
        fixing && settings put global "$k" "$v"
    fi
done
if [ $defaults_ok = 1 ]; then ok "Visualizer- en balkinstellingen"; else bad "Visualizer-/balkinstellingen leeg"; fi

# ---------- 8. USB port as host (mouse, front camera) ----------
if [ "$(getprop persist.sys.qf.usb.debug)" = "true" ]; then
    bad "USB-poort staat in PC-modus (muis/voorcam werkt niet)"
    if fixing; then
        setprop persist.sys.qf.usb.debug false
        echo host > /sys/devices/platform/soc/soc:aon/5fff0000.usb/musb_mode 2>/dev/null
        info "USB-poort weer host"
    fi
else
    ok "USB-poort host (muis, voorcamera)"
fi

# ---------- 9. rear camera boot fix ----------
if [ -f /data/adb/service.d/98_tp_i2c_fix.sh ]; then
    ok "Achteruitrijcamera-fix bij opstarten"
else
    bad "Achteruitrijcamera-fix ontbreekt (/data/adb/service.d/98_tp_i2c_fix.sh)"
fi

# ---------- 10. Astra QuickController (the floating ball, replaces Quickball) ----------
QC=com.astra.quickcontroller
QC_SVC=$QC/$QC.QcAccessibility
inst_if_missing $QC AstraQuickController.apk "Astra QuickController (zwevende bal)"
if pm path $QC >/dev/null 2>&1; then
    a=$(settings get secure enabled_accessibility_services)
    if echo "$a" | grep -q "$QC_SVC"; then
        ok "QuickController altijd aan"
    else
        bad "QuickController staat niet aan"
        if fixing; then
            appops set $QC SYSTEM_ALERT_WINDOW allow
            appops set $QC WRITE_SETTINGS allow
            pm grant $QC android.permission.WRITE_SECURE_SETTINGS >/dev/null 2>&1
            pm grant $QC android.permission.RECORD_AUDIO >/dev/null 2>&1
            dumpsys deviceidle whitelist +$QC >/dev/null 2>&1
            case "$a" in null|"") a="$QC_SVC" ;; *) a="$a:$QC_SVC" ;; esac
            settings put secure enabled_accessibility_services "$a"
            settings put secure accessibility_enabled 1
            am start-foreground-service -n $QC/.BallService >/dev/null 2>&1
            info "QuickController aangezet"
        fi
    fi
fi
if pm path io.github.chayanforyou.quickball >/dev/null 2>&1; then
    bad "Oude Quickball nog geinstalleerd"
    if fixing; then
        pm uninstall io.github.chayanforyou.quickball >/dev/null 2>&1
        a=$(settings get secure enabled_accessibility_services)
        a=$(echo "$a" | tr ':' '
' | grep -v '^io.github.chayanforyou.quickball/' | grep -v '^$' | tr '
' ':' | sed 's/:$//')
        settings put secure enabled_accessibility_services "$a"
        info "Quickball verwijderd"
    fi
else
    ok "Geen oude Quickball"
fi

[ $REBOOT = 1 ] && echo "REBOOT|1"
[ "$MODE" = fix ] && info "klaar"
exit 0
