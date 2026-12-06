#!/system/bin/sh
# Astra: Bluetooth watchdog. On this unit system_server can crash once early in
# boot (keystore not ready in WiFi's DataIntegrityChecker); Android's own
# Bluetooth stack then stays dead ("enabled" but state OFF, no
# com.android.bluetooth process) and the quick settings toggle does nothing.
# Checks a few times after boot and restarts the stack when it is stuck.
# NOT installed on the unit yet (needs the user's OK).
# Install: copy to /data/adb/service.d/ (LF endings), chmod 755.
# Undo: delete it from /data/adb/service.d/.
(
  sleep 60
  for i in 1 2 3 4 5; do
    on=$(settings get global bluetooth_on)
    if [ "$on" = "1" ] && ! pidof com.android.bluetooth >/dev/null; then
      log -t AstraBt "bluetooth stuck (try $i), restarting"
      svc bluetooth disable
      sleep 3
      svc bluetooth enable
    fi
    sleep 60
  done
) &
