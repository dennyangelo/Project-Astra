#!/system/bin/sh
cmd overlay disable --user 0 com.qf.overlay.animations.smooth60
cmd overlay disable --user 0 com.qf.overlay.systemui.smooth60
rm -f /data/adb/qf_smooth60_enabled
settings put global window_animation_scale 0.0
settings put global transition_animation_scale 0.1
settings put global animator_duration_scale 1.0
echo Standaard animaties hersteld!
