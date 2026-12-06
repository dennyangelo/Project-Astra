package com.astra.systemui.motion;

import android.content.Context;
import android.database.ContentObserver;
import android.net.Uri;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.util.Log;

import java.lang.reflect.Method;

import de.robv.android.xposed.XC_MethodHook;
import de.robv.android.xposed.XposedBridge;
import de.robv.android.xposed.XposedHelpers;

/**
 * system_server: lets apps use the full 1024px while the bar floats.
 *
 * Android 10's DisplayPolicy subtracts the navigation bar height from the app
 * area (DisplayInfo "app 768 x 970") whether or not a navigation bar window
 * exists. With astra_nav_immersive=1 getNavigationBarHeight() reports 0, so
 * the app bounds become the whole screen and the (now floating) bar overlaps
 * the app instead of sitting below it.
 *
 * Resize with the bar (astra_nav_resize=1, default): the bar writes
 * astra_nav_shown at the start of every slide. While it is up, app frames stay
 * at the vendor's 768x970 (nothing sits under the bar); while it is down they
 * get the full 768x1024. Only the window frames change, never the display
 * configuration, so apps resize in place and no activity restarts.
 *
 * Safety: the flags are cached volatiles, read once at systemReady and updated
 * by a ContentObserver - nothing here does IPC or takes a lock inside the
 * layout path. With the flag off every hook is a pass-through.
 */
public final class SystemServerFx {

    private static final String TAG = "AstraFx";
    private static volatile boolean sImmersive;
    private static volatile boolean sResize = true;
    private static volatile boolean sShown = true;
    private static volatile boolean sInset = true;
    private static Object sPolicy;
    private static int sDbg;

    private static void dbg(String m) {
        if (sDbg < 80) {
            sDbg++;
            XposedBridge.log("AstraFx dbg[" + sImmersive + "] " + m);
        }
    }
    private static final ThreadLocal<int[]> SAVED = new ThreadLocal<int[]>() {
        @Override
        protected int[] initialValue() {
            return new int[2];
        }
    };

    private SystemServerFx() {
    }

    private static final int BAR_H = 54;

    /** A normal app window (TYPE_BASE_APPLICATION .. LAST_APPLICATION_WINDOW). */
    private static boolean isApp(Object ws) {
        try {
            Object attrs = XposedHelpers.getObjectField(ws, "mAttrs");
            int type = ((android.view.WindowManager.LayoutParams) attrs).type;
            return type >= 1 && type <= 99;
        } catch (Throwable t) {
            return false;
        }
    }

    /** Apps get the whole screen: immersive and the bar is down (or resizing is off). */
    private static boolean expand() {
        return sImmersive && (sInset || !sResize || !sShown);
    }

    /**
     * Inset mode (astra_nav_inset): a full-screen app window gets the bottom BAR_H px as a
     * fixed content/visible/stable inset, whether the bar is up or not. Apps keep their
     * content above it and draw their background under it; the bar never resizes them.
     * Runs after the vendor clamp and our expand, so the frame is the full screen here.
     */
    private static void applyInset(Object win) {
        if (!sInset || !sImmersive || !isApp(win)) return;
        try {
            Object wf = XposedHelpers.getObjectField(win, "mWindowFrames");
            android.graphics.Rect parent = (android.graphics.Rect) XposedHelpers.getObjectField(wf, "mParentFrame");
            android.graphics.Rect fr = (android.graphics.Rect) XposedHelpers.getObjectField(wf, "mFrame");
            if (parent == null || fr == null || parent.top != 0 || parent.bottom < 1024) return;
            if (fr.top != 0 || fr.bottom != parent.bottom || fr.width() != parent.width()) return;
            int cut = fr.bottom - BAR_H;
            for (String fn : new String[]{"mContentFrame", "mVisibleFrame", "mStableFrame"}) {
                android.graphics.Rect r = (android.graphics.Rect) XposedHelpers.getObjectField(wf, fn);
                if (r != null && r.bottom > cut) r.bottom = cut;
            }
            for (String fn : new String[]{"mContentInsets", "mVisibleInsets", "mStableInsets"}) {
                android.graphics.Rect r = (android.graphics.Rect) XposedHelpers.getObjectField(wf, fn);
                if (r != null && r.bottom < BAR_H) r.bottom = BAR_H;
            }
        } catch (Throwable t) {
            dbg("inset err " + t);
        }
    }

    public static void hook(ClassLoader cl) {
        SettingsRedirect.hook(cl);
        try {
            Class<?> dp = XposedHelpers.findClass("com.android.server.wm.DisplayPolicy", cl);
            XposedBridge.hookAllMethods(dp, "getNavigationBarHeight", new XC_MethodHook() {
                @Override
                protected void afterHookedMethod(MethodHookParam p) {
                    if (sPolicy == null) tryInit(p.thisObject);
                    if (sImmersive) p.setResult(0);
                }
            });
            // QF vendor code (WindowState.changeLayoutFrame) clamps every
            // full-height app frame to bottom=970 in portrait. In immersive the
            // bottom is put back to the full screen after it ran.
            try {
                Class<?> ws = XposedHelpers.findClass("com.android.server.wm.WindowState", cl);
                // ...and getRectForType hands app windows a fixed 768x970 frame
                XposedBridge.hookAllMethods(ws, "getRectForType", new XC_MethodHook() {
                    @Override
                    protected void afterHookedMethod(MethodHookParam p) {
                        Object r = p.getResult();
                        if (!expand()) return;
                        if (!(r instanceof android.graphics.Rect)) return;
                        android.graphics.Rect rr = (android.graphics.Rect) r;
                        if (rr.bottom == 970 && rr.left == 0 && rr.right == 768) {
                            p.setResult(new android.graphics.Rect(rr.left, rr.top, rr.right, 1024));
                        }
                    }
                });
                // changeLayoutFrame is a tiny private method that ART inlines into
                // computeFrameLw, which bypasses the hook below: deoptimize the caller.
                try {
                    Method deopt = XposedBridge.class.getDeclaredMethod("deoptimizeMethod", java.lang.reflect.Member.class);
                    for (Method m : ws.getDeclaredMethods()) {
                        if (m.getName().equals("computeFrameLw") || m.getName().equals("changeLayoutFrame")) {
                            deopt.invoke(null, m);
                            XposedBridge.log("AstraFx deoptimized WindowState." + m.getName());
                        }
                    }
                } catch (Throwable t) {
                    XposedBridge.log("AstraFx deoptimize failed: " + t);
                }
                XposedBridge.hookAllMethods(ws, "computeFrameLw", new XC_MethodHook() {
                    @Override
                    protected void afterHookedMethod(MethodHookParam p) {
                        try {
                            fixFrame(p);
                        } finally {
                            applyInset(p.thisObject);
                        }
                    }

                    private void fixFrame(MethodHookParam p) {
                        if (!sImmersive) return;
                        final boolean full = expand();
                        // Vendor code bounds fullscreen portrait windows at y=970: the
                        // frame ends up [0,-54][768,970] (shifted up) or [0,0][768,970]
                        // (cut short). Put it back on the full 768x1024 screen.
                        try {
                            Object wf = XposedHelpers.getObjectField(p.thisObject, "mWindowFrames");
                            android.graphics.Rect parent = (android.graphics.Rect) XposedHelpers.getObjectField(wf, "mParentFrame");
                            if (parent == null || parent.bottom < 1024 || parent.top != 0) return;
                            android.graphics.Rect fr = (android.graphics.Rect) XposedHelpers.getObjectField(wf, "mFrame");
                            if (fr == null || fr.width() != parent.width()) return;
                            if (!full && fr.bottom == parent.bottom && isApp(p.thisObject)) {
                                // bar up: app windows end where the bar starts
                                int cut = parent.bottom - BAR_H;
                                String[] all = {"mFrame", "mCompatFrame", "mContentFrame", "mVisibleFrame",
                                        "mStableFrame", "mDecorFrame", "mDisplayFrame"};
                                for (String fn : all) {
                                    try {
                                        android.graphics.Rect r = (android.graphics.Rect) XposedHelpers.getObjectField(wf, fn);
                                        if (r != null && r.bottom > cut) r.bottom = cut;
                                    } catch (Throwable ignored) {
                                    }
                                }
                                return;
                            }
                            if (fr.bottom != 970) return;
                            if (!full && fr.top >= 0) return;   // bar up: 768x970 is what we want
                            String[] names = {"mFrame", "mCompatFrame", "mContentFrame", "mVisibleFrame", "mStableFrame", "mDecorFrame"};
                            for (String fn : names) {
                                try {
                                    android.graphics.Rect r = (android.graphics.Rect) XposedHelpers.getObjectField(wf, fn);
                                    if (r == null || r.bottom != 970) continue;
                                    if (!full) r.top = Math.max(0, r.top);          // bar up: [0,0][768,970]
                                    else if (r.top < 0) r.offset(0, -r.top);
                                    else r.bottom = parent.bottom;
                                } catch (Throwable ignored) {
                                }
                            }
                            dbg("frame fixed " + p.thisObject + " -> " + fr.toShortString());
                        } catch (Throwable t) {
                            dbg("frames err " + t);
                        }
                    }
                });
                XposedBridge.hookAllMethods(ws, "changeLayoutFrame", new XC_MethodHook() {
                    @Override
                    protected void beforeHookedMethod(MethodHookParam p) {
                        if (p.args.length < 2) return;
                        android.graphics.Rect a = (android.graphics.Rect) p.args[0];
                        android.graphics.Rect b = (android.graphics.Rect) p.args[1];
                        int[] keep = SAVED.get();
                        keep[0] = a != null ? a.bottom : -1;
                        keep[1] = b != null ? b.bottom : -1;
                    }

                    @Override
                    protected void afterHookedMethod(MethodHookParam p) {
                        if (!expand() || p.args.length < 2) return;
                        int[] keep = SAVED.get();
                        android.graphics.Rect a = (android.graphics.Rect) p.args[0];
                        android.graphics.Rect b = (android.graphics.Rect) p.args[1];
                        if (keep[0] >= 1000 && a != null) a.bottom = keep[0];
                        if (keep[0] >= 1000 && b != null && keep[1] > 0) b.bottom = keep[1];
                    }
                });
            } catch (Throwable t) {
                XposedBridge.log("AstraFx changeLayoutFrame hook err: " + t);
            }
            XposedBridge.hookAllMethods(dp, "systemReady", new XC_MethodHook() {
                @Override
                protected void afterHookedMethod(MethodHookParam p) {
                    dbg("systemReady");
                    try {
                        onReady(p.thisObject);
                    } catch (Throwable t) {
                        Log.e(TAG, "system ready", t);
                    }
                }
            });
            XposedBridge.log("AstraFx: DisplayPolicy hooked");
        } catch (Throwable t) {
            XposedBridge.log("AstraFx system_server hook err: " + t);
        }
    }

    private static long sNextTry;

    /** Init on first use; the settings provider may not be up yet early in boot, so retry. */
    private static void tryInit(Object policy) {
        long now = android.os.SystemClock.uptimeMillis();
        if (now < sNextTry) return;
        sNextTry = now + 2000;
        try {
            onReady(policy);
        } catch (Throwable t) {
            sPolicy = null;
            XposedBridge.log("AstraFx system_server init retry: " + t);
        }
    }

    private static void onReady(Object policy) throws Exception {
        if (sPolicy != null) return;
        final Context ctx = (Context) NavBarFx.getField(policy, "mContext");
        boolean v0 = Settings.Global.getInt(ctx.getContentResolver(), FxSettings.IMMERSIVE, 0) != 0;
        sPolicy = policy;
        sImmersive = v0;
        sResize = Settings.Global.getInt(ctx.getContentResolver(), FxSettings.RESIZE, 1) != 0;
        sShown = Settings.Global.getInt(ctx.getContentResolver(), FxSettings.SHOWN, 1) != 0;
        sInset = Settings.Global.getInt(ctx.getContentResolver(), FxSettings.INSET, 1) != 0;
        XposedBridge.log("AstraFx system_server: immersive=" + sImmersive + " resize=" + sResize + " inset=" + sInset);
        if (sImmersive) reconfigureAsync();
        ContentObserver bar = new ContentObserver(new Handler(Looper.getMainLooper())) {
            @Override
            public void onChange(boolean self, Uri uri) {
                boolean was = expand(), wasInset = sInset;
                sResize = Settings.Global.getInt(ctx.getContentResolver(), FxSettings.RESIZE, 1) != 0;
                sShown = Settings.Global.getInt(ctx.getContentResolver(), FxSettings.SHOWN, 1) != 0;
                sInset = Settings.Global.getInt(ctx.getContentResolver(), FxSettings.INSET, 1) != 0;
                if (expand() != was || sInset != wasInset) relayout();
            }
        };
        ctx.getContentResolver().registerContentObserver(Settings.Global.getUriFor(FxSettings.RESIZE), false, bar);
        ctx.getContentResolver().registerContentObserver(Settings.Global.getUriFor(FxSettings.SHOWN), false, bar);
        ctx.getContentResolver().registerContentObserver(Settings.Global.getUriFor(FxSettings.INSET), false, bar);
        try {
            serveAppLayer(ctx);
        } catch (Throwable t) {
            Log.w(TAG, "serveAppLayer: " + t);
        }
        ctx.getContentResolver().registerContentObserver(
                Settings.Global.getUriFor(FxSettings.IMMERSIVE), false,
                new ContentObserver(new Handler(Looper.getMainLooper())) {
                    @Override
                    public void onChange(boolean self, Uri uri) {
                        boolean v = Settings.Global.getInt(ctx.getContentResolver(), FxSettings.IMMERSIVE, 0) != 0;
                        if (v == sImmersive) return;
                        sImmersive = v;
                        XposedBridge.log("AstraFx system_server: immersive -> " + v);
                        reconfigureAsync();
                    }
                });
    }

    /**
     * The bar process asks for the app layer (all task stacks, no bars or overlays) to
     * capture it for the resize animation (AppFreeze). The reply goes only to the bar.
     */
    private static void serveAppLayer(final Context ctx) {
        ctx.registerReceiver(new android.content.BroadcastReceiver() {
            @Override
            public void onReceive(Context c, android.content.Intent in) {
                try {
                    Object dc = NavBarFx.getField(sPolicy, "mDisplayContent");
                    Object stacks = NavBarFx.getField(dc, "mTaskStackContainers");
                    Object sc = call(stacks, "getSurfaceControl");
                    android.os.IBinder h = (android.os.IBinder) call(sc, "getHandle");
                    android.os.Bundle b = new android.os.Bundle();
                    b.putBinder("layer", h);
                    android.content.Intent out = new android.content.Intent(AppFreeze.ACT_LAYER)
                            .setPackage("com.qf.navigationbar")
                            .addFlags(android.content.Intent.FLAG_RECEIVER_REGISTERED_ONLY)
                            .putExtra("b", b);
                    java.lang.reflect.Field fa = android.os.UserHandle.class.getDeclaredField("ALL");
                    fa.setAccessible(true);
                    ctx.sendBroadcastAsUser(out, (android.os.UserHandle) fa.get(null));
                    Log.i(TAG, "system_server: app layer handle sent");
                } catch (Throwable t) {
                    Log.w(TAG, "app layer: " + t);
                }
            }
        }, new android.content.IntentFilter(AppFreeze.ACT_GET), null,
                new Handler(Looper.getMainLooper()));
    }

    private static Object call(Object o, String name) throws Exception {
        Method m = findMethod(o.getClass(), name);
        return m.invoke(o);
    }

    private static void reconfigureAsync() {
        new Handler(Looper.getMainLooper()).post(new Runnable() {
            @Override
            public void run() {
                reconfigure();
            }
        });
    }

    /** Recompute the display's app bounds now (otherwise only on the next config change). */
    private static void reconfigure() {
        try {
            Object dc = NavBarFx.getField(sPolicy, "mDisplayContent");
            Object wms;
            try {
                wms = NavBarFx.getField(dc, "mWmService");
            } catch (NoSuchFieldException e) {
                wms = NavBarFx.getField(dc, "mService");
            }
            Object lock = NavBarFx.getField(wms, "mGlobalLock");
            Method m = null;
            for (Class<?> k = wms.getClass(); k != null && m == null; k = k.getSuperclass()) {
                for (Method c : k.getDeclaredMethods()) {
                    if (c.getName().equals("reconfigureDisplayLocked") && c.getParameterTypes().length == 1) {
                        m = c;
                        break;
                    }
                }
            }
            if (m == null) throw new NoSuchMethodException("WMS.reconfigureDisplayLocked");
            m.setAccessible(true);
            synchronized (lock) {
                m.invoke(wms, dc);
            }
            Log.i(TAG, "system_server: display reconfigured");
        } catch (Throwable t) {
            Log.w(TAG, "reconfigure: " + t + " (applies on next config change)");
        }
    }

    /**
     * Lay out every window again with the current flags: only frames change, the
     * configuration stays, so apps get a plain resize. Runs on the main thread.
     */
    private static void relayout() {
        try {
            Object dc = NavBarFx.getField(sPolicy, "mDisplayContent");
            Object wms;
            try {
                wms = NavBarFx.getField(dc, "mWmService");
            } catch (NoSuchFieldException e) {
                wms = NavBarFx.getField(dc, "mService");
            }
            Object lock = NavBarFx.getField(wms, "mGlobalLock");
            Object placer = NavBarFx.getField(wms, "mWindowPlacerLocked");
            Method need = findMethod(dc.getClass(), "setLayoutNeeded");
            Method trav = findMethod(placer.getClass(), "requestTraversal");
            synchronized (lock) {
                need.invoke(dc);
                trav.invoke(placer);
            }
        } catch (Throwable t) {
            if (sDbg < 80) {
                sDbg++;
                XposedBridge.log("AstraFx relayout: " + t);
            }
        }
    }

    private static Method findMethod(Class<?> c, String name) throws NoSuchMethodException {
        while (c != null) {
            for (Method m : c.getDeclaredMethods()) {
                if (m.getName().equals(name) && m.getParameterTypes().length == 0) {
                    m.setAccessible(true);
                    return m;
                }
            }
            c = c.getSuperclass();
        }
        throw new NoSuchMethodException(name);
    }
}
