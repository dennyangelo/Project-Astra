#!/system/bin/sh
# Astra QuickController (the floating ball) always on.
# `pm install -r` drops an app from enabled_accessibility_services and an app left in the
# "stopped" state gets no BOOT_COMPLETED, so the ball would stay away after an update.
# This puts the accessibility service back and starts the ball once the boot is done.
QC=com.astra.quickcontroller
SVC=$QC/$QC.QcAccessibility
until [ "$(getprop sys.boot_completed)" = "1" ]; do sleep 2; done
sleep 8
pm path $QC >/dev/null 2>&1 || exit 0
cur=$(settings get secure enabled_accessibility_services)
case "$cur" in
  *"$SVC"*) ;;
  null|"") settings put secure enabled_accessibility_services "$SVC" ;;
  *) settings put secure enabled_accessibility_services "$cur:$SVC" ;;
esac
settings put secure accessibility_enabled 1
am start-foreground-service -n $QC/.BallService >/dev/null 2>&1
