#!/system/bin/sh
# RustDesk input (taps, swipes, keys) on the 7862 unit.
#
# RustDesk's Android viewer can only *inject* input through its accessibility
# service, com.carriez.flutter_hbb/.InputService. Without it a remote session is
# view-only: the screen shows every move, and nothing that is tapped reacts. The
# service is dropped from `enabled_accessibility_services` by `pm install -r` and
# `pm uninstall` of *any* app (measured on this ROM), and the Astra launcher is
# installed often, so it is put back at every boot and kept in step with the
# other services this unit runs.
#
# Installed as /data/adb/service.d/99_auto_adb_rustdesk.sh (0755, root:root).
# `installeer_rustdesk_input.ps1` pushes it and applies it right away.
(
  while [ "$(getprop sys.boot_completed)" != "1" ]; do
    sleep 2
  done
  sleep 8

  ensure_input_service() {
    cur=$(settings get secure enabled_accessibility_services)
    case "$cur" in
      *com.carriez.flutter_hbb/.InputService*) ;;
      null|"") settings put secure enabled_accessibility_services com.carriez.flutter_hbb/.InputService ;;
      *) settings put secure enabled_accessibility_services "$cur:com.carriez.flutter_hbb/.InputService" ;;
    esac
    settings put secure accessibility_enabled 1
    # The grant is pruned with the list, so it is asked for again too.
    pm grant com.carriez.flutter_hbb android.permission.WRITE_SECURE_SETTINGS >/dev/null 2>&1 || true
    # Kept alive behind the launcher: a session that is killed loses its input service.
    dumpsys deviceidle whitelist +com.carriez.flutter_hbb >/dev/null 2>&1 || true
  }

  ensure_input_service
  sleep 20
  # A launcher update in the first seconds after boot prunes the list again.
  ensure_input_service
) &

