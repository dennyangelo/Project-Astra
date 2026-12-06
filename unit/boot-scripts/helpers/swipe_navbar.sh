#!/system/bin/sh
# Ultra-lightweight (0% CPU) TOP-EDGE ONLY swipe-down watcher for Android Quick Settings (Wi-Fi/BT/Brightness)
# Bottom bar is NEVER hidden — stays permanently visible!
# goodix-ts calibration: Y raw 0..2600 -> screen 0..1024 (YScale = 0.394)
# Top edge: raw Y <= 95 (~37px), swipe down delta >= 85 (~34px)

DEV="/dev/input/event4"
START_Y=-1
CUR_Y=-1
TRIGGERED=0

getevent -l "$DEV" | while read -r ev_type ev_code ev_val; do
    case "$ev_code" in
        ABS_MT_POSITION_Y)
            Y=$((0x$ev_val))
            CUR_Y=$Y
            if [ "$START_Y" -lt 0 ]; then
                START_Y=$Y
                TRIGGERED=0
            elif [ "$TRIGGERED" -eq 0 ] && [ "$START_Y" -le 95 ] && [ $((CUR_Y - START_Y)) -ge 85 ]; then
                TRIGGERED=1
                cmd statusbar expand-settings >/dev/null 2>&1 &
            fi
            ;;
        BTN_TOUCH)
            if [ "$ev_val" = "UP" ]; then
                if [ "$TRIGGERED" -eq 0 ] && [ "$START_Y" -ge 0 ] && [ "$START_Y" -le 95 ] && [ "$CUR_Y" -ge 0 ] && [ $((CUR_Y - START_Y)) -ge 85 ]; then
                    cmd statusbar expand-settings >/dev/null 2>&1 &
                fi
                START_Y=-1
                CUR_Y=-1
                TRIGGERED=0
            fi
            ;;
        ABS_MT_TRACKING_ID)
            if [ "$ev_val" = "ffffffff" ]; then
                START_Y=-1
                CUR_Y=-1
                TRIGGERED=0
            fi
            ;;
    esac
done
