package com.astra.quickcontroller;

import android.accessibilityservice.AccessibilityService;
import android.content.ContentResolver;
import android.content.Context;
import android.content.Intent;
import android.media.AudioManager;
import android.os.Handler;
import android.os.HandlerThread;
import android.os.SystemClock;
import android.provider.Settings;
import android.util.Log;
import android.view.KeyEvent;

import java.lang.reflect.Method;

/**
 * What the buttons do. Everything that can block (QF volume service, settings,
 * root) runs on one worker thread, so the animation never waits.
 *
 * Volume on the QF001 goes through android.qf.os.VolumeManager (the MCU volume
 * that the bottom bar shows, 0..32). AudioManager and volume keys do not move it.
 */
final class Actions {

    private static final String TAG = "AstraQC";
    static final int VOL_MAX = 32;
    private static final int[] BRIGHT = {3, 6, 10, 18, 30, 50, 80, 120, 170, 220, 255};

    interface Listener {
        /** A level changed: kind "vol" or "bright", value 0..1, text to show. */
        void onLevel(String kind, float value, String text);
    }

    private static Handler sIo;
    private static Object sVm;
    private static boolean sVmTried;

    private Actions() {
    }

    private static synchronized Handler io() {
        if (sIo == null) {
            HandlerThread t = new HandlerThread("qc-io");
            t.start();
            sIo = new Handler(t.getLooper());
        }
        return sIo;
    }

    static void run(final Context ctx, final String a, final Listener l, final Handler ui) {
        // global actions straight away on the main thread: they are instant
        switch (a) {
            case "HOME": global(ctx, AccessibilityService.GLOBAL_ACTION_HOME, KeyEvent.KEYCODE_HOME); return;
            case "BACK": global(ctx, AccessibilityService.GLOBAL_ACTION_BACK, KeyEvent.KEYCODE_BACK); return;
            case "RECENTS": global(ctx, AccessibilityService.GLOBAL_ACTION_RECENTS, KeyEvent.KEYCODE_APP_SWITCH); return;
            case "NOTIFICATIONS": global(ctx, AccessibilityService.GLOBAL_ACTION_NOTIFICATIONS, -1); return;
            case "QUICK_SETTINGS": global(ctx, AccessibilityService.GLOBAL_ACTION_QUICK_SETTINGS, -1); return;
            case "SCREENSHOT": global(ctx, AccessibilityService.GLOBAL_ACTION_TAKE_SCREENSHOT, KeyEvent.KEYCODE_SYSRQ); return;
            case "PLAY_PAUSE": media(ctx, KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE); return;
            case "NEXT": media(ctx, KeyEvent.KEYCODE_MEDIA_NEXT); return;
            case "PREV": media(ctx, KeyEvent.KEYCODE_MEDIA_PREVIOUS); return;
            case "ASTRA": launch(ctx, "com.astra.dash"); return;
            default: break;
        }
        io().post(new Runnable() {
            @Override
            public void run() {
                try {
                    if (a.equals("VOL_UP") || a.equals("VOL_DOWN")) {
                        final int v = volume(ctx, a.equals("VOL_UP") ? 1 : -1);
                        post(ui, l, "vol", v / (float) VOL_MAX, "Volume " + v);
                    } else if (a.equals("BRIGHT_UP") || a.equals("BRIGHT_DOWN")) {
                        final int b = brightness(ctx, a.equals("BRIGHT_UP") ? 1 : -1);
                        post(ui, l, "bright", b / 255f, "Helderheid " + Math.round(b / 2.55f) + "%");
                    }
                } catch (Throwable t) {
                    Log.w(TAG, a + ": " + t);
                }
            }
        });
    }

    private static void post(Handler ui, final Listener l, final String kind, final float v, final String text) {
        if (l == null || ui == null) return;
        ui.post(new Runnable() {
            @Override
            public void run() {
                l.onLevel(kind, v, text);
            }
        });
    }

    /* ------------------------------------------------------------- volume */

    private static Object vm(Context ctx) {
        if (sVm != null || sVmTried) return sVm;
        sVmTried = true;
        try {
            Class<?> k = Class.forName("android.qf.os.VolumeManager");
            Object vm = k.getMethod("getInstance").invoke(null);
            try {
                k.getMethod("initVolumeManager", Context.class).invoke(vm, ctx.getApplicationContext());
            } catch (NoSuchMethodException ignored) {
                // older firmware: no init
            }
            sVm = vm;
        } catch (Throwable t) {
            Log.w(TAG, "QF VolumeManager not available: " + t);
        }
        return sVm;
    }

    /** Step the QF media volume; returns the new value (0..32). */
    static int volume(Context ctx, int dir) {
        Object vm = vm(ctx);
        if (vm != null) {
            try {
                Object st = vm.getClass().getMethod("getCurrentVolumeState").invoke(vm);
                if (st != null) {
                    Method get = st.getClass().getMethod("getVolumeVal");
                    Method set = st.getClass().getMethod("setVolumeVal", int.class);
                    int v = (Integer) get.invoke(st);
                    int nv = Math.max(0, Math.min(VOL_MAX, v + dir));
                    if (nv != v) set.invoke(st, nv);
                    return nv;
                }
            } catch (Throwable t) {
                Log.w(TAG, "QF volume: " + t);
            }
        }
        AudioManager am = (AudioManager) ctx.getSystemService(Context.AUDIO_SERVICE);
        am.adjustStreamVolume(AudioManager.STREAM_MUSIC,
                dir > 0 ? AudioManager.ADJUST_RAISE : AudioManager.ADJUST_LOWER, AudioManager.FLAG_SHOW_UI);
        int max = Math.max(1, am.getStreamMaxVolume(AudioManager.STREAM_MUSIC));
        return Math.round(am.getStreamVolume(AudioManager.STREAM_MUSIC) * VOL_MAX / (float) max);
    }

    /** Current QF volume 0..32, or -1. */
    static int volumeNow(Context ctx) {
        Object vm = vm(ctx);
        if (vm == null) return -1;
        try {
            Object st = vm.getClass().getMethod("getCurrentVolumeState").invoke(vm);
            return st == null ? -1 : (Integer) st.getClass().getMethod("getVolumeVal").invoke(st);
        } catch (Throwable t) {
            return -1;
        }
    }

    /* --------------------------------------------------------- brightness */

    static int brightness(Context ctx, int dir) {
        ContentResolver cr = ctx.getContentResolver();
        int cur = Settings.System.getInt(cr, Settings.System.SCREEN_BRIGHTNESS, 100);
        int idx = 0;
        for (int i = 0; i < BRIGHT.length; i++) if (BRIGHT[i] <= cur) idx = i;
        int nidx = Math.max(0, Math.min(BRIGHT.length - 1, idx + dir));
        if (dir > 0 && BRIGHT[idx] < cur && nidx == idx) nidx = Math.min(BRIGHT.length - 1, idx + 1);
        int nv = BRIGHT[nidx];
        try {
            Settings.System.putInt(cr, Settings.System.SCREEN_BRIGHTNESS_MODE,
                    Settings.System.SCREEN_BRIGHTNESS_MODE_MANUAL);
            Settings.System.putInt(cr, Settings.System.SCREEN_BRIGHTNESS, nv);
        } catch (Throwable t) {
            // no WRITE_SETTINGS yet: try through root once
            Root.sh("settings put system screen_brightness_mode 0; settings put system screen_brightness " + nv);
        }
        return nv;
    }

    /* ----------------------------------------------------- global / media */

    private static void global(Context ctx, int action, final int keyFallback) {
        QcAccessibility a = QcAccessibility.sInstance;
        if (a != null && a.performGlobalAction(action)) return;
        if (action == AccessibilityService.GLOBAL_ACTION_HOME) {
            Intent i = new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_HOME)
                    .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            try {
                ctx.startActivity(i);
                return;
            } catch (Throwable ignored) {
                // fall through to the key
            }
        }
        if (keyFallback < 0) {
            if (action == AccessibilityService.GLOBAL_ACTION_NOTIFICATIONS) Root.shAsync("cmd statusbar expand-notifications");
            else if (action == AccessibilityService.GLOBAL_ACTION_QUICK_SETTINGS) Root.shAsync("cmd statusbar expand-settings");
            return;
        }
        Root.shAsync("input keyevent " + keyFallback);
    }

    private static void media(Context ctx, int code) {
        AudioManager am = (AudioManager) ctx.getSystemService(Context.AUDIO_SERVICE);
        long t = SystemClock.uptimeMillis();
        am.dispatchMediaKeyEvent(new KeyEvent(t, t, KeyEvent.ACTION_DOWN, code, 0));
        am.dispatchMediaKeyEvent(new KeyEvent(t, t, KeyEvent.ACTION_UP, code, 0));
    }

    private static void launch(Context ctx, String pkg) {
        Intent i = ctx.getPackageManager().getLaunchIntentForPackage(pkg);
        if (i == null) return;
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try {
            ctx.startActivity(i);
        } catch (Throwable ignored) {
            // not installed
        }
    }
}
