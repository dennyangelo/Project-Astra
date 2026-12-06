package com.astra.systemui.motion;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.ColorSpace;
import android.graphics.Paint;
import android.graphics.PixelFormat;
import android.graphics.Rect;
import android.hardware.HardwareBuffer;
import android.os.Bundle;
import android.os.Handler;
import android.os.HandlerThread;
import android.os.IBinder;
import android.os.Looper;
import android.os.SystemClock;
import android.util.Log;
import android.view.Gravity;
import android.view.View;
import android.view.WindowManager;

import java.util.ArrayList;
import java.util.List;

/**
 * Makes the app look as if it resizes together with the bottom bar, without fading or
 * stretching anything.
 *
 * The app layer alone (no bars, no overlays) is captured before ("B") and after ("A") the
 * real resize, which happens unseen behind a still picture. The two are compared row by
 * row: rows that stayed in place (top-anchored), rows that moved by the full bar height
 * (bottom-anchored: toolbars, buttons), rows that moved half of it (centred: maps,
 * dialogs), and new rows. While the bar slides every part slides from its old to its new
 * place, drawn from A; at the end the picture IS the live app, so it simply goes away.
 *
 * The app layer's handle (DisplayContent.mTaskStackContainers) comes from our
 * system_server hook (SystemServerFx) by broadcast. Without it, null is returned and the
 * caller falls back.
 */
final class AppFreeze {
    private static final String TAG = "AstraFx";
    static final String ACT_GET = "com.astra.fx.GET_APP_LAYER";
    static final String ACT_LAYER = "com.astra.fx.APP_LAYER";
    private static final int TYPE_PHONE = 2002;   // above apps, below overlays + bars

    private static IBinder sLayer;
    // the last hide: the full-size app's rows and its parts. Showing the bar again over
    // the same screen is the exact reverse, so the parts can move with the bar at once.
    private static int[][] sMemSig;
    private static List<Seg> sMemSegs;
    private static int sMemH;
    private static String sMemComp;
    // the same screen at quarter size: comparing that needs only a tiny read-back (a full
    // one blocks the render thread, which the bar's frames share, for ~20 ms)
    private static final float SIG_SCALE = 0.25f;
    private static int[][] sMemSmall;
    private String mComp;
    private static Handler sWork;
    // the show picture's own UI thread: adding a window costs ~25 ms (relayout over
    // binder) and must not stall the bar's frames on the main thread
    private static Handler sUi;
    private static final Handler MAIN = new Handler(Looper.getMainLooper());

    /* -------------------------------------------------------------- handle */

    static void init(final Context ctx) {
        if (sWork != null) return;
        HandlerThread t = new HandlerThread("AstraFreeze");
        t.start();
        sWork = new Handler(t.getLooper());
        HandlerThread u = new HandlerThread("AstraFreezeUi", android.os.Process.THREAD_PRIORITY_DISPLAY);
        u.start();
        sUi = new Handler(u.getLooper());
        ctx.registerReceiver(new BroadcastReceiver() {
            @Override
            public void onReceive(Context c, Intent i) {
                Bundle b = i.getBundleExtra("b");
                IBinder h = b != null ? b.getBinder("layer") : null;
                if (h != null) {
                    sLayer = h;
                    Log.i(TAG, "app layer handle received");
                }
            }
        }, new IntentFilter(ACT_LAYER));
        request(ctx);
    }

    static void request(Context ctx) {
        try {
            ctx.sendBroadcast(new Intent(ACT_GET).setPackage("android"));
        } catch (Throwable t) {
            Log.w(TAG, "layer request: " + t);
        }
    }

    static boolean available(Context ctx) {
        if (sLayer != null && sLayer.isBinderAlive()) return true;
        sLayer = null;
        request(ctx);
        return false;
    }

    static Bitmap capture(Rect crop) {
        return capture(crop, 1f);
    }

    static Bitmap capture(Rect crop, float scale) {
        IBinder h = sLayer;
        if (h == null) return null;
        try {
            Class<?> sc = Class.forName("android.view.SurfaceControl");
            Object sgb = sc.getMethod("captureLayers", IBinder.class, Rect.class, float.class)
                    .invoke(null, h, crop, scale);
            if (sgb == null) return null;
            Object gb = sgb.getClass().getMethod("getGraphicBuffer").invoke(sgb);
            ColorSpace cs;
            try {
                cs = (ColorSpace) sgb.getClass().getMethod("getColorSpace").invoke(sgb);
            } catch (Throwable e) {
                cs = ColorSpace.get(ColorSpace.Named.SRGB);
            }
            HardwareBuffer hb = (HardwareBuffer) HardwareBuffer.class
                    .getMethod("createFromGraphicBuffer", gb.getClass()).invoke(null, gb);
            return Bitmap.wrapHardwareBuffer(hb, cs);
        } catch (Throwable t) {
            Log.w(TAG, "captureLayers: " + t);
            return null;
        }
    }

    /* ------------------------------------------------------------ instance */

    private final WindowManager mWm;
    private final int mW, mH, mHB, mHA, mOff;
    private final boolean mShow;
    private final Bitmap mB;
    private volatile Bitmap mA;
    private volatile List<Seg> mSegs;
    private volatile boolean mDead;
    private float mQ0 = -1f;
    private final FreezeView mView;
    private Handler mViewH = MAIN;      // the thread the window lives on

    /** Redraw from any thread. */
    private void redraw() {
        if (Looper.myLooper() == mViewH.getLooper()) mView.invalidate();
        else mView.postInvalidate();
    }

    private static final class Seg {
        int a0, a1, d;
        boolean matched;

        Seg(int a0, int a1, int d, boolean m) {
            this.a0 = a0;
            this.a1 = a1;
            this.d = d;
            this.matched = m;
        }
    }

    /**
     * Captures the app as it is and puts that picture up over it (looks identical).
     * @param show true when the bar comes up (app gets smaller), false when it goes away
     */
    static AppFreeze begin(WindowManager wm, Context ctx, int w, int h, int bar, boolean show,
                           String comp) {
        if (!available(ctx)) return null;
        Bitmap b = capture(new Rect(0, 0, w, h));
        if (b == null) return null;
        AppFreeze f = new AppFreeze(wm, ctx, w, h, bar, show, b);
        f.mComp = comp;
        if (show) {
            // the comparison costs ~50 ms: never on the main thread (the bar must move now)
            final AppFreeze ff = f;
            sWork.post(new Runnable() {
                @Override
                public void run() {
                    ff.tryPredict();
                }
            });
        }
        WindowManager.LayoutParams lp = new WindowManager.LayoutParams(
                WindowManager.LayoutParams.MATCH_PARENT, h, TYPE_PHONE,
                WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE
                        | WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE
                        | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN
                        | WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS
                        | WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED,
                PixelFormat.TRANSLUCENT);
        lp.gravity = Gravity.TOP | Gravity.LEFT;
        lp.windowAnimations = 0;
        lp.setTitle("AstraAppFreeze");
        try {
            wm.addView(f.mView, lp);
        } catch (Throwable t) {
            Log.w(TAG, "freeze window: " + t);
            return null;
        }
        return f;
    }

    interface Ready {
        void done(AppFreeze f);
    }

    /**
     * For showing the bar: captures the app on the worker and attaches FreezeView
     * on sUi with zero row-slicing or prediction delay (~15ms).
     */
    static void beginShowAsync(final WindowManager wm, final Context ctx, final int w, final int h,
                               final int bar, final Ready cb) {
        if (!available(ctx)) {
            cb.done(null);
            return;
        }
        sWork.post(new Runnable() {
            @Override
            public void run() {
                final Bitmap b = capture(new Rect(0, 0, w, h));
                sUi.post(new Runnable() {
                    @Override
                    public void run() {
                        if (b == null) {
                            MAIN.post(new Runnable() {
                                @Override
                                public void run() {
                                    cb.done(null);
                                }
                            });
                            return;
                        }
                        final AppFreeze f = new AppFreeze(wm, ctx, w, h, bar, true, b);
                        f.mViewH = sUi;
                        if (!f.attach()) {
                            b.recycle();
                            MAIN.post(new Runnable() {
                                @Override
                                public void run() {
                                    cb.done(null);
                                }
                            });
                            return;
                        }
                        MAIN.post(new Runnable() {
                            @Override
                            public void run() {
                                cb.done(f);
                            }
                        });
                    }
                });
            }
        });
    }

    private boolean attach() {
        WindowManager.LayoutParams lp = new WindowManager.LayoutParams(
                WindowManager.LayoutParams.MATCH_PARENT, mH, TYPE_PHONE,
                WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE
                        | WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE
                        | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN
                        | WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS
                        | WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED,
                // opaque: it covers the whole app, so SurfaceFlinger drops the app below
                // instead of blending a full-screen layer every frame
                PixelFormat.OPAQUE);
        lp.gravity = Gravity.TOP | Gravity.LEFT;
        lp.windowAnimations = 0;
        lp.setTitle("AstraAppFreeze");
        try {
            mWm.addView(mView, lp);
            return true;
        } catch (Throwable t) {
            Log.w(TAG, "freeze window: " + t);
            return false;
        }
    }

    /** The activity in front (the bar runs as the system uid, so this is allowed). */
    static String topComponent(Context c) {
        try {
            android.app.ActivityManager am = (android.app.ActivityManager) c.getSystemService(Context.ACTIVITY_SERVICE);
            List<android.app.ActivityManager.RunningTaskInfo> t = am.getRunningTasks(1);
            if (t != null && !t.isEmpty() && t.get(0).topActivity != null) {
                return t.get(0).topActivity.flattenToShortString();
            }
        } catch (Throwable ignored) {
        }
        return null;
    }

    private AppFreeze(WindowManager wm, Context ctx, int w, int h, int bar, boolean show, Bitmap b) {
        mWm = wm;
        mW = w;
        mH = h;
        mShow = show;
        mHB = show ? h : h - bar;
        mHA = show ? h - bar : h;
        mOff = mHA - mHB;
        mB = b;
        mView = new FreezeView(ctx);
    }

    /** Runs r on the main thread once the picture is on screen. */
    void whenShown(final Runnable r) {
        mView.getViewTreeObserver().addOnDrawListener(new android.view.ViewTreeObserver.OnDrawListener() {
            boolean done;

            @Override
            public void onDraw() {
                if (done) return;
                done = true;
                MAIN.post(r);
            }
        });
        mView.invalidate();
    }

    /**
     * Call right after the app was told to resize: waits (on a worker) until it has drawn
     * at the new size, captures it, works out the parts, then runs ready on the main thread.
     */
    void awaitAfter(final Runnable ready) {
        sWork.post(new Runnable() {
            @Override
            public void run() {
                final long t0 = SystemClock.uptimeMillis();
                Rect strip = new Rect(0, Math.min(mHA, mHB) + 4, mW, mH - 4);
                Bitmap ref = soft(capture(strip));
                long seen = 0;
                while (!mDead && SystemClock.uptimeMillis() - t0 < 320) {
                    SystemClock.sleep(16);
                    Bitmap now = soft(capture(strip));
                    boolean changed = ref != null && now != null && differs(ref, now);
                    if (now != null) now.recycle();
                    if (changed) {
                        if (seen == 0) seen = SystemClock.uptimeMillis();
                        else if (SystemClock.uptimeMillis() - seen >= 16) break;   // one more frame
                    }
                }
                if (ref != null) ref.recycle();
                if (mDead) return;
                Bitmap a = capture(new Rect(0, 0, mW, mH));
                if (a == null) {
                    // no after picture: the old one stays until the end, then a plain swap
                    if (ready != null) MAIN.post(ready);
                    return;
                }
                List<Seg> segs = analyse(a);
                final Bitmap fa = a;
                final List<Seg> fs = segs;
                Log.i(TAG, "freeze: app redrawn in " + (SystemClock.uptimeMillis() - t0) + "ms, parts " + describe(segs));
                MAIN.post(new Runnable() {
                    @Override
                    public void run() {
                        if (mDead) {
                            fa.recycle();
                            return;
                        }
                        mA = fa;
                        mSegs = fs;
                        redraw();
                        if (ready != null) ready.run();
                    }
                });
            }
        });
    }

    boolean ready() {
        return mSegs != null;
    }

    private volatile List<Seg> mPred;
    private float mPredP0 = -1f;
    private volatile boolean mLiveReady;

    /** Same screen as at the last hide? Then reuse its parts, reversed. */
    private void tryPredict() {
        int[][] mem = sMemSmall;
        List<Seg> segs = sMemSegs;
        if (mem == null || segs == null || sMemH != mH) return;
        try {
            int[][] now = small(mW, mH);
            if (now == null || now.length != mem.length) return;
            int n = 0, ok = 0;
            int lim = Math.min(now.length, (int) ((mH - 60) * SIG_SCALE));   // the bottom is under the bar
            for (int y = 0; y < lim; y++) {
                n++;
                if (sameRow(now[y], mem[y])) ok++;
            }
            // same activity: its layout is the same even when its content moves (clock,
            // map, visualizer); another activity must look the same to be trusted
            boolean sameApp = mComp != null && mComp.equals(sMemComp);
            if (n > 0 && ok >= n * (sameApp ? 0.4f : 0.85f) && !mDead) {
                mPred = segs;
                redraw();
            }
            boolean hit = n > 0 && ok >= n * (sameApp ? 0.4f : 0.85f);
            Log.i(TAG, "freeze show: " + (hit ? "same screen, parts " + describe(segs)
                    : "screen changed (" + ok + "/" + n + "), measuring") + " " + mComp);
        } catch (Throwable t) {
            Log.w(TAG, "freeze predict: " + t);
        }
    }

    boolean predicted() {
        return mPred != null;
    }

    /** Predicted mode: only waits until the live app has redrawn, so the picture may go. */
    void awaitLive() {
        sWork.post(new Runnable() {
            @Override
            public void run() {
                long t0 = SystemClock.uptimeMillis();
                // the window crop is applied at once; the app's redraw shows above it
                Rect strip = new Rect(0, Math.max(0, mHA - 70), mW, mHA - 2);
                Bitmap ref = soft(capture(strip));
                while (!mDead && SystemClock.uptimeMillis() - t0 < 450) {
                    SystemClock.sleep(16);
                    Bitmap now = soft(capture(strip));
                    boolean changed = ref != null && now != null && differs(ref, now);
                    if (now != null) now.recycle();
                    if (changed) {
                        SystemClock.sleep(20);
                        break;
                    }
                }
                if (ref != null) ref.recycle();
                Log.i(TAG, "freeze show: live app redrawn in " + (SystemClock.uptimeMillis() - t0) + "ms");
                mLiveReady = true;
            }
        });
    }

    private volatile float mQ = -1f;
    private volatile boolean mMorphing, mMorphDone;

    /**
     * Moves the parts to their new place on their own clock (used when the bar comes up:
     * the app needs ~250 ms to redraw, by then the bar is nearly there; catching up in the
     * last frames would jump). Bottom parts come out from behind the bar.
     */
    void morph(long ms, android.animation.TimeInterpolator ip) {
        if (mMorphing) return;
        mMorphing = true;
        android.animation.ValueAnimator va = android.animation.ValueAnimator.ofFloat(0f, 1f);
        va.setDuration(ms);
        va.setInterpolator(ip);
        va.addUpdateListener(new android.animation.ValueAnimator.AnimatorUpdateListener() {
            @Override
            public void onAnimationUpdate(android.animation.ValueAnimator a) {
                mQ = (Float) a.getAnimatedValue();
                redraw();
            }
        });
        va.addListener(new android.animation.AnimatorListenerAdapter() {
            @Override
            public void onAnimationEnd(android.animation.Animator a) {
                mQ = 1f;
                mMorphDone = true;
                redraw();
            }
        });
        va.start();
    }

    /** Synthetic whole-screen crossfade (no row-slicing or pixel tearing). */
    void crossfade(final long ms, final android.animation.TimeInterpolator ip) {
        if (mMorphing || mDead) return;
        mMorphing = true;
        Runnable startAnim = new Runnable() {
            @Override
            public void run() {
                if (mDead) {
                    mMorphDone = true;
                    return;
                }
                android.animation.ValueAnimator va = android.animation.ValueAnimator.ofFloat(1f, 0f);
                va.setDuration(ms);
                va.setInterpolator(ip);
                va.addUpdateListener(new android.animation.ValueAnimator.AnimatorUpdateListener() {
                    @Override
                    public void onAnimationUpdate(android.animation.ValueAnimator a) {
                        mView.mAlpha = (Float) a.getAnimatedValue();
                        redraw();
                    }
                });
                va.addListener(new android.animation.AnimatorListenerAdapter() {
                    @Override
                    public void onAnimationEnd(android.animation.Animator a) {
                        mView.mAlpha = 0f;
                        mMorphDone = true;
                        redraw();
                    }
                });
                va.start();
            }
        };
        if (Looper.myLooper() == mViewH.getLooper()) startAnim.run();
        else mViewH.post(startAnim);
    }

    /** The picture may go: the synthetic crossfade has finished. */
    boolean finished() {
        return mMorphDone;
    }

    /**
     * Bar progress 0..1 (0 = where the bar starts, 1 = where it ends). When the after
     * picture comes in late (bar already moving), the parts start from there and catch up
     * by the end, so nothing jumps.
     */
    void setProgress(float p) {
        mView.mP = p;
        if (mLayers == null) redraw();
    }

    /* ------------------------------------------------- compositor layers */

    // predicted show: each part is its own layer above the (static) picture and only its
    // position changes per frame, in the same transaction as the bar (see SfMove)
    private volatile android.view.SurfaceControl[] mLayers;
    private Seg[] mLayerSegs;

    /** On the UI thread, once the window has its surface and the parts are known. */
    private void buildLayers() {
        buildLayers(mB, mPred);
    }

    /** Hiding: the after picture's parts, once known (call on the main thread). */
    void buildHideLayers() {
        if (mA != null && mSegs != null) buildLayers(mA, mSegs);
    }

    private void buildLayers(Bitmap src, List<Seg> segs) {
        if (segs == null || src == null || mDead) return;
        android.view.SurfaceControl parent = SfMove.surfaceOf(mView);
        if (parent == null) {
            Log.i(TAG, "freeze layers: no window surface yet");
            return;
        }
        int last = segs.size() - 1;
        android.view.SurfaceControl[] out = new android.view.SurfaceControl[segs.size()];
        Seg[] os = new Seg[segs.size()];
        android.view.SurfaceControl.Transaction t = new android.view.SurfaceControl.Transaction();
        for (int i = 0; i <= last; i++) {
            Seg g = segs.get(i);
            // z like drawParts: new content, then the middle, then the fixed header, then
            // the fixed bottom on top of everything
            int z = !g.matched ? 1 : anchoredSeg(segs, i) ? (i == 0 ? 3 : 4) : 2;
            out[i] = SfMove.picture(parent, src, mW, g.a0, Math.min(g.a1, src.getHeight()), z, t);
            os[i] = g;
            if (out[i] == null) {
                for (android.view.SurfaceControl c : out) if (c != null) SfMove.remove(c);
                return;
            }
        }
        t.apply();
        mLayerSegs = os;
        mLayers = out;
        redraw();      // the window itself now only shows the still picture under them
        Log.i(TAG, "freeze layers: " + out.length);
    }

    boolean layered() {
        return mLayers != null;
    }

    /** Puts every part where it is at bar progress p (0..1). */
    void layersAt(android.view.SurfaceControl.Transaction t, float p) {
        android.view.SurfaceControl[] l = mLayers;
        Seg[] g = mLayerSegs;
        if (l == null || g == null) return;
        for (int i = 0; i < l.length; i++) {
            SfMove.setPosition(t, l[i], 0, Math.round(g[i].a0 - p * g[i].d));
        }
    }

    private static boolean anchoredSeg(List<Seg> segs, int i) {
        Seg s = segs.get(i);
        return (i == 0 && s.d == 0) || (i == segs.size() - 1 && s.d != 0 && i > 0
                && Math.abs(s.d) >= Math.abs(segs.get(i - 1).d));
    }

    void drop() {
        mDead = true;
        mView.mGone = true;
        Runnable rm = new Runnable() {
            @Override
            public void run() {
                // the window first: the parts are its children and go with it. Removing them
                // first would show the bare picture under them for a frame.
                android.view.SurfaceControl[] l = mLayers;
                try {
                    mWm.removeViewImmediate(mView);
                } catch (Throwable ignored) {
                }
                mLayers = null;
                if (l != null) for (android.view.SurfaceControl c : l) if (c != null) SfMove.remove(c);
            }
        };
        if (Looper.myLooper() == mViewH.getLooper()) rm.run();
        else mViewH.post(rm);
        mViewH.post(new Runnable() {
            @Override
            public void run() {
                mB.recycle();
                if (mA != null) mA.recycle();
            }
        });
    }

    /* ------------------------------------------------------------ analysis */

    private static Bitmap soft(Bitmap hw) {
        if (hw == null) return null;
        try {
            Bitmap s = hw.copy(Bitmap.Config.ARGB_8888, false);
            hw.recycle();
            return s;
        } catch (Throwable t) {
            return null;
        }
    }

    private static boolean differs(Bitmap x, Bitmap y) {
        int w = Math.min(x.getWidth(), y.getWidth()), h = Math.min(x.getHeight(), y.getHeight());
        for (int yy = 0; yy < h; yy += 3) {
            for (int xx = 4; xx < w; xx += 12) {
                if (pd(x.getPixel(xx, yy), y.getPixel(xx, yy)) > 40) return true;
            }
        }
        return false;
    }

    private static int pd(int a, int b) {
        return Math.abs(((a >>> 24) & 255) - ((b >>> 24) & 255))
                + Math.abs(((a >> 16) & 255) - ((b >> 16) & 255))
                + Math.abs(((a >> 8) & 255) - ((b >> 8) & 255))
                + Math.abs((a & 255) - (b & 255));
    }

    private static final int COLS = 64;

    private int[][] rows(Bitmap hw, int h) {
        Bitmap s = hw.copy(Bitmap.Config.ARGB_8888, false);
        int[] px = new int[mW * h];
        s.getPixels(px, 0, mW, 0, 0, mW, h);
        s.recycle();
        int[][] r = new int[h][COLS];
        for (int y = 0; y < h; y++) {
            int base = y * mW;
            for (int k = 0; k < COLS; k++) r[y][k] = px[base + (int) ((k + 0.5f) * mW / COLS)];
        }
        return r;
    }

    /** The app layer now, at SIG_SCALE: one int row per scaled line. */
    private static int[][] small(int w, int h) {
        Bitmap hw = capture(new Rect(0, 0, w, h), SIG_SCALE);
        if (hw == null) return null;
        Bitmap s = soft(hw);
        if (s == null) return null;
        int sw = s.getWidth(), sh = s.getHeight();
        int[] px = new int[sw * sh];
        s.getPixels(px, 0, sw, 0, 0, sw, sh);
        s.recycle();
        int[][] r = new int[sh][sw];
        for (int y = 0; y < sh; y++) System.arraycopy(px, y * sw, r[y], 0, sw);
        return r;
    }

    private static boolean sameRow(int[] a, int[] b) {
        int n = Math.min(a.length, b.length);
        if (n == 0) return false;
        long sum = 0;
        for (int k = 0; k < n; k++) sum += pd(a[k], b[k]);
        return sum / n < 18;
    }

    private static boolean same(int[] a, int[] b) {
        int sum = 0;
        for (int k = 0; k < COLS; k++) sum += pd(a[k], b[k]);
        return sum / COLS < 18;
    }

    private List<Seg> analyse(Bitmap a) {
        List<Seg> out = new ArrayList<>();
        int[][] ra, rb;
        try {
            ra = rows(a, mHA);
            rb = rows(mB, mHB);
        } catch (Throwable t) {
            Log.w(TAG, "freeze analyse: " + t);
            out.add(new Seg(0, mHA, 0, true));
            return out;
        }
        int lim = Math.min(mHA, mHB);
        // rows that stayed in place, from the top
        int top = lim, run = 0;
        for (int y = 0; y < lim; y++) {
            if (same(ra[y], rb[y])) run = 0;
            else if (++run >= 4) {
                top = y - 3;
                break;
            }
        }
        // rows that moved with the bar, from the bottom
        int bot = mHA;
        run = 0;
        for (int y = mHA - 1; y >= top; y--) {
            int by = y - mOff;
            if (by < 0 || by >= mHB) break;
            if (same(ra[y], rb[by])) {
                run = 0;
                bot = y;
            } else if (++run >= 4) {
                break;
            }
        }
        if (bot < top) bot = top;
        out.add(new Seg(0, top, 0, true));
        if (bot > top) {
            // the middle: centred content moves half the bar height; else new content
            int bestD = 0;
            float best = 0f;
            int[] tries = {mOff / 2, mOff / 4, mOff * 3 / 4};
            for (int d : tries) {
                int n = 0, ok = 0;
                for (int y = top; y < bot; y++) {
                    int by = y - d;
                    if (by < 0 || by >= mHB) continue;
                    n++;
                    if (same(ra[y], rb[by])) ok++;
                }
                float f = n > 0 ? ok / (float) n : 0f;
                if (f > best) {
                    best = f;
                    bestD = d;
                }
            }
            boolean m = best >= 0.6f;
            out.add(new Seg(top, bot, m ? bestD : 0, m));
        }
        if (bot < mHA) out.add(new Seg(bot, mHA, mOff, true));
        if (!mShow) {
            sMemSmall = small(mW, mHA);
            sMemSig = ra;
            sMemSegs = out;
            sMemH = mHA;
            sMemComp = mComp;
        }
        return out;
    }

    private static String describe(List<Seg> s) {
        StringBuilder b = new StringBuilder();
        for (Seg g : s) b.append('[').append(g.a0).append('-').append(g.a1).append(" d").append(g.d)
                .append(g.matched ? "" : "?").append(']');
        return b.toString();
    }

    /* ------------------------------------------------------------ drawing */

    private final class FreezeView extends View {
        volatile float mP;
        volatile float mAlpha = 1f;
        volatile boolean mGone;
        private final Paint mPaint = new Paint(Paint.FILTER_BITMAP_FLAG);
        private final Rect mS = new Rect(), mD = new Rect();

        FreezeView(Context c) {
            super(c);
        }

        @Override
        protected void onDraw(Canvas c) {
            if (mGone || mB == null || mB.isRecycled()) return;
            float a = Math.max(0f, Math.min(1f, mAlpha));
            if (a <= 0.005f) return;
            mPaint.setAlpha(Math.round(a * 255f));
            int bh = mB.getHeight();
            int bw = mB.getWidth();
            float p = Math.max(0f, Math.min(1f, mP));
            // Subtle whole-frame synthetic lift/settle so nothing slices or tears
            int dy = Math.round(mOff * 0.25f * p);
            mS.set(0, 0, bw, bh);
            mD.set(0, 0, mW, Math.max(1, mH + dy));
            c.drawBitmap(mB, mS, mD, mPaint);
        }
    }
}
