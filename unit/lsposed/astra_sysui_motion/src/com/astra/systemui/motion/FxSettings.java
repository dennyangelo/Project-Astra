package com.astra.systemui.motion;

import android.content.Context;
import android.database.ContentObserver;
import android.net.Uri;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;

import java.util.ArrayList;
import java.util.List;

/**
 * The switches Astra (Settings > Look > Unit bar) writes, as Settings.Global
 * keys so adb can flip them too. Changes apply live in every hooked process.
 *
 *   astra_vis_style      0 stock bar, 1..5 visualizer styles        (default 1)
 *   astra_vis_top        1 subtle visualizer in status bar + QS      (default 1)
 *   astra_vis_mic        1 microphone as last-resort audio source    (default 1)
 *   astra_vis_demo       1 synthetic music, for choosing a style      (default 0)
 *   astra_nav_immersive  1 bar floats over full-screen apps, hides    (default 0)
 *   astra_nav_hide_ms    idle time before the bar slides away         (default 5000)
 *   astra_fx_motion      1 shade/QS motion + the music seam under the shade (default 1)
 *   astra_nav_resize     1 apps shrink while the bar is up, grow when it hides (default 1)
 *   astra_nav_shown      written by the bar itself (1 up, 0 hidden); read by system_server
 */
public final class FxSettings {

    public static final String STYLE = "astra_vis_style";
    public static final String TOP = "astra_vis_top";
    public static final String MIC = "astra_vis_mic";
    public static final String DEMO = "astra_vis_demo";
    public static final String IMMERSIVE = "astra_nav_immersive";
    public static final String HIDE_MS = "astra_nav_hide_ms";
    public static final String MOTION = "astra_fx_motion";
    public static final String RESIZE = "astra_nav_resize";
    /** 1: apps never change size; the strip under the bar mirrors the app. Default 0 (user: the app must move with the bar). */
    public static final String SAFE = "astra_nav_safe";
    /**
     * Fixed content margin (default on): apps stay full screen and are told the bottom 54 px
     * are a stable system inset, so they keep their own buttons above the bar and draw
     * their background under it. Showing or hiding the bar then changes nothing in the
     * app: no resize, no picture tricks. 0 = the old resize with the bar.
     */
    public static final String INSET = "astra_nav_inset";
    public static final String SHOWN = "astra_nav_shown";

    private static volatile int sStyle = 1;
    private static volatile boolean sTop = true;
    private static volatile boolean sMic = true;
    private static volatile boolean sDemo;
    private static volatile boolean sImmersive;
    private static volatile int sHideMs = 5000;
    private static volatile boolean sMotion = true;
    private static volatile boolean sResize = true;
    private static volatile boolean sSafe = false;
    private static volatile boolean sInset = true;
    private static boolean sInit;
    private static final List<Runnable> sListeners = new ArrayList<>();

    private FxSettings() {
    }

    public static synchronized void init(final Context ctx) {
        if (sInit) return;
        sInit = true;
        load(ctx);
        ContentObserver obs = new ContentObserver(new Handler(Looper.getMainLooper())) {
            @Override
            public void onChange(boolean self, Uri uri) {
                load(ctx);
                List<Runnable> copy;
                synchronized (FxSettings.class) {
                    copy = new ArrayList<>(sListeners);
                }
                for (Runnable r : copy) {
                    try {
                        r.run();
                    } catch (Throwable ignored) {
                        // a listener must never break the others
                    }
                }
            }
        };
        for (String k : new String[]{STYLE, TOP, MIC, DEMO, IMMERSIVE, HIDE_MS, MOTION, RESIZE, SAFE, INSET}) {
            try {
                ctx.getContentResolver().registerContentObserver(Settings.Global.getUriFor(k), false, obs);
            } catch (Throwable ignored) {
                // observer is a nicety; values were loaded once
            }
        }
    }

    /** Runs on the main thread after any key changed. */
    public static synchronized void listen(Runnable r) {
        sListeners.add(r);
    }

    private static void load(Context ctx) {
        sStyle = clamp(get(ctx, STYLE, 1), 0, 5);
        sTop = get(ctx, TOP, 1) != 0;
        sMic = get(ctx, MIC, 1) != 0;
        sDemo = get(ctx, DEMO, 0) != 0;
        sImmersive = get(ctx, IMMERSIVE, 0) != 0;
        sHideMs = clamp(get(ctx, HIDE_MS, 5000), 1500, 60000);
        sMotion = get(ctx, MOTION, 1) != 0;
        sResize = get(ctx, RESIZE, 1) != 0;
        sSafe = get(ctx, SAFE, 0) != 0;
        sInset = get(ctx, INSET, 1) != 0;
    }

    private static int get(Context ctx, String key, int def) {
        try {
            return Settings.Global.getInt(ctx.getContentResolver(), key, def);
        } catch (Throwable t) {
            return def;
        }
    }

    private static int clamp(int v, int lo, int hi) {
        return v < lo ? lo : (v > hi ? hi : v);
    }

    public static int style() { return sStyle; }
    public static boolean top() { return sTop; }
    public static boolean mic() { return sMic; }
    public static boolean demo() { return sDemo; }
    public static boolean immersive() { return sImmersive; }
    public static int hideMs() { return sHideMs; }
    public static boolean motion() { return sMotion; }
    public static boolean resize() { return sResize && !sInset; }
    public static boolean inset() { return sInset; }
    public static boolean safe() { return sSafe; }
}
