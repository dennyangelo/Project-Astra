#!/system/bin/sh
# Runs BEFORE zygote & system_server start!
# True immersive fullscreen (apps get full [0,0][768,970]), native top-swipe Quick Settings (65px hidden by immersive.status=*),
# always-visible 54px ultra-slim bottom bar, & permanent Wi-Fi ADB!
resetprop persist.sys.qf.sp.project false
resetprop persist.sys.qf.prj_type navi4
resetprop persist.sys.ui.name gongban_style2_sp
resetprop persist.sys.qf.launcher com.openauto.dash
resetprop persist.sys.navigation_bar_height 54
resetprop sys.navigation_bar_height 54
resetprop sys.status_bar_height 65

# Clean up any temporary live update symlink in /data/app before PackageManagerService scans
find /data/app -maxdepth 1 -type l -name 'com.qf.navigationbar-*' -delete 2>/dev/null || true

# Ensure Wi-Fi ADB (port 5555) + Developer Options stay permanently enabled (never breaks USB Debugging)
resetprop persist.sys.qf.development true
resetprop persist.adb.tcp.port 5555
resetprop service.adb.tcp.port 5555
