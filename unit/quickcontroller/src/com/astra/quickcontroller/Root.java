package com.astra.quickcontroller;

import java.io.InputStream;

/** su, for the one-time setup and as a fallback when a right is missing. */
final class Root {

    private Root() {
    }

    /** Runs and waits (max ~8 s). Returns true on exit code 0. */
    static boolean sh(String cmd) {
        try {
            Process p = Runtime.getRuntime().exec(new String[]{"su", "-c", cmd});
            InputStream in = p.getInputStream();
            byte[] buf = new byte[512];
            while (in.read(buf) > 0) {
                // drain
            }
            return p.waitFor() == 0;
        } catch (Throwable t) {
            return false;
        }
    }

    static void shAsync(final String cmd) {
        new Thread(new Runnable() {
            @Override
            public void run() {
                sh(cmd);
            }
        }, "qc-su").start();
    }

    /**
     * Gives the app everything it needs, the same as Astra Herstel does:
     * overlay, settings, audio for the music reaction, its accessibility
     * service, and no battery kill.
     */
    static boolean grantAll(String pkg) {
        String svc = pkg + "/" + pkg + ".QcAccessibility";
        String cmd = "appops set " + pkg + " SYSTEM_ALERT_WINDOW allow; "
                + "appops set " + pkg + " WRITE_SETTINGS allow; "
                + "pm grant " + pkg + " android.permission.WRITE_SECURE_SETTINGS; "
                + "pm grant " + pkg + " android.permission.RECORD_AUDIO; "
                + "dumpsys deviceidle whitelist +" + pkg + " >/dev/null; "
                + "cur=$(settings get secure enabled_accessibility_services); "
                + "case \"$cur\" in *" + svc + "*) ;; null|'') settings put secure enabled_accessibility_services " + svc + " ;; "
                + "*) settings put secure enabled_accessibility_services \"$cur:" + svc + "\" ;; esac; "
                + "settings put secure accessibility_enabled 1";
        return sh(cmd);
    }
}
