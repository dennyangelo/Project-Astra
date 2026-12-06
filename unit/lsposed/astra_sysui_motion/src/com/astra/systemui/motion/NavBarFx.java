package com.astra.systemui.motion;

import android.animation.Animator;
import android.animation.AnimatorListenerAdapter;
import android.content.Context;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.PixelFormat;
import android.graphics.RectF;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;
import android.view.Choreographer;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.view.animation.PathInterpolator;
import android.widget.ImageView;

import java.lang.reflect.Field;

import de.robv.android.xposed.XC_MethodHook;
import de.robv.android.xposed.XposedBridge;
import de.robv.android.xposed.XposedHelpers;

/**
 * Everything that happens inside com.qf.navigationbar.
 *
 * 1. Visualizer: a {@link VisDrawable} in VolumeWidget's overlay, aligned to
 *    the 16 stock ticks. Volume comes from VolumeWidget.updateSlider(0..32),
 *    the same call that lights the stock ticks.
 * 2. Immersive (astra_nav_immersive=1): the bar window is re-added as
 *    TYPE_NAVIGATION_BAR_PANEL. Only TYPE_NAVIGATION_BAR makes the window
 *    manager reserve the 54px, so apps now lay out full-screen underneath and
 *    the bar floats over them. (policy_control does not work on this ROM: app
 *    frames stay 970px and the edge swipe does not bring the bar back.)
 * 3. Auto-hide: after astra_nav_hide_ms without touch the bar slides down and
 *    a white handle rises in from below the edge; tap or swipe up on the bottom
 *    edge brings the bar back. A volume change also brings it back.
 * 4. Apps move with it: at the start of every slide the bar writes
 *    astra_nav_shown, and SystemServerFx gives apps 768x970 while the bar is up
 *    and 768x1024 while it is down.
 *
 * Everything is reversible live: astra_nav_immersive=0 puts the original
 * window back with its original LayoutParams.
 */
public final class NavBarFx {

    private static final String TAG = "AstraFx";
    private static final int TYPE_NAV = 2019;          // TYPE_NAVIGATION_BAR
    private static final int TYPE_NAV_PANEL = 2024;    // TYPE_NAVIGATION_BAR_PANEL
    private static final int TAG_INSTALLED = 0x7f0a99a0;
    private static final int PILL_H = 44;   // touch strip for the swipe up

    private static final PathInterpolator EASE_OUT = new PathInterpolator(0.05f, 0.7f, 0.1f, 1f);
    private static final PathInterpolator EASE_IN = new PathInterpolator(0.4f, 0f, 0.9f, 0.6f);

    private static final Handler MAIN = new Handler(Looper.getMainLooper());
    private static Handler sIo;
    private static int sShownWritten = -1;

    private static VisDrawable sVis;
    private static ImageView[] sTicks;
    private static View sWidget;

    private static View sRoot;                       // the bar window's root view
    private static WindowManager.LayoutParams sOrigLp;
    private static WindowManager sWm;
    private static boolean sPanel;                   // window currently added as panel
    private static int sBarH = 54;
    private static boolean sHidden;
    private static boolean sTouching;
    private static PillView sPill;
    private static VisDrawable sEdge;
    private static boolean sPillAdded;
    private static boolean sSwitching;

    private NavBarFx() {
    }

    public static void hook(ClassLoader cl) {
        hookVolumeWidget(cl);
        hookWindowManager();
    }

    /* ======================================================== visualizer */

    private static void hookVolumeWidget(ClassLoader cl) {
        try {
            Class<?> vw = XposedHelpers.findClass("com.qf.navigationbar.widget.VolumeWidget", cl);
            XposedBridge.hookAllMethods(vw, "onAttachedToWindow", new XC_MethodHook() {
                @Override
                protected void afterHookedMethod(MethodHookParam param) {
                    try {
                        install((View) param.thisObject);
                    } catch (Throwable t) {
                        Log.e(TAG, "nav install", t);
                    }
                }
            });
            XposedBridge.hookAllMethods(vw, "onDetachedFromWindow", new XC_MethodHook() {
                @Override
                protected void afterHookedMethod(MethodHookParam param) {
                    if (sVis != null && param.thisObject == sWidget) sVis.stop();
                }
            });
            XposedBridge.hookAllMethods(vw, "updateSlider", new XC_MethodHook() {
                @Override
                protected void afterHookedMethod(MethodHookParam param) {
                    try {
                        if (param.args == null || param.args.length == 0) return;
                        int v = (Integer) param.args[0];
                        boolean external = false;
                        try {
                            external = (Boolean) getField(param.thisObject, "mExternalChange");
                        } catch (Throwable ignored) {
                            // field name differs on other builds
                        }
                        onVolume(v, external);
                    } catch (Throwable t) {
                        Log.w(TAG, "updateSlider hook: " + t);
                    }
                }
            });
        } catch (Throwable t) {
            XposedBridge.log("AstraFx VolumeWidget hook err: " + t);
        }
    }

    private static void install(final View widget) {
        Context ctx = widget.getContext();
        FxSettings.init(ctx);
        sWidget = widget;
        try {
            sTicks = (ImageView[]) getField(widget, "imageViews");
        } catch (Throwable t) {
            sTicks = null;
        }
        if (widget.getTag(TAG_INSTALLED) == null) {
            widget.setTag(TAG_INSTALLED, Boolean.TRUE);
            final SpectrumEngine engine = SpectrumEngine.get(ctx);
            engine.setAllowMic(FxSettings.mic());
            final VisRenderer r = new VisRenderer(VisRenderer.MODE_NAV);
            final RectF track = new RectF();
            final float[] cx = new float[VisRenderer.TICKS];
            sVis = new VisDrawable(widget, r, engine, false, new VisDrawable.Geometry() {
                @Override
                public boolean area(RectF dst) {
                    if (track.width() <= 0f) measureTrack(widget, track, cx, r);
                    if (track.width() <= 0f) return false;
                    dst.set(track);
                    return true;
                }
            });
            widget.addOnLayoutChangeListener(new View.OnLayoutChangeListener() {
                @Override
                public void onLayoutChange(View v, int l, int t, int ri, int b,
                                           int ol, int ot, int or, int ob) {
                    sVis.setBounds(0, 0, ri - l, b - t);
                    measureTrack(widget, track, cx, r);
                    sVis.invalidateSelf();
                }
            });
            sVis.setBounds(0, 0, Math.max(1, widget.getWidth()), Math.max(1, widget.getHeight()));
            widget.getOverlay().add(sVis);
            FxSettings.listen(new Runnable() {
                @Override
                public void run() {
                    engine.setAllowMic(FxSettings.mic());
                    applyStyle();
                    applyImmersive();
                }
            });
            try {
                Object cur = getField(widget, "mCurVolume");
                if (cur instanceof Integer) sVis.renderer().setVolume(((Integer) cur) / 32f, false);
            } catch (Throwable ignored) {
                // first updateSlider sets it
            }
            Log.i(TAG, "nav visualizer installed, ticks=" + (sTicks == null ? 0 : sTicks.length));
        }
        applyStyle();
        sVis.start();
        // window root is known by now (addView ran before attach)
        MAIN.post(new Runnable() {
            @Override
            public void run() {
                applyImmersive();
                installEdge();
            }
        });
    }

    /** Light seam along the top edge of the whole bar, driven by the same music. */
    private static void installEdge() {
        final View root = sRoot;
        if (root == null || sEdge != null) return;
        Context ctx = root.getContext();
        final VisRenderer er = new VisRenderer(VisRenderer.MODE_STRIP);
        sEdge = new VisDrawable(root, er, SpectrumEngine.get(ctx), VisDrawable.KIND_EDGE_TOP,
                new VisDrawable.Geometry() {
                    @Override
                    public boolean area(RectF dst) {
                        if (root.getWidth() <= 0) return false;
                        dst.set(0f, 0f, root.getWidth(), root.getHeight());
                        return true;
                    }
                });
        root.addOnLayoutChangeListener(new View.OnLayoutChangeListener() {
            @Override
            public void onLayoutChange(View v, int l, int t, int ri, int b, int ol, int ot, int or, int ob) {
                sEdge.setBounds(0, 0, ri - l, b - t);
            }
        });
        sEdge.setBounds(0, 0, Math.max(1, root.getWidth()), Math.max(1, root.getHeight()));
        root.getOverlay().add(sEdge);
        Runnable apply = new Runnable() {
            @Override
            public void run() {
                int st = FxSettings.style();
                er.setStyle(st == 0 ? 1 : st);
                sEdge.setEnabled(st != 0);
                sEdge.kick();
            }
        };
        apply.run();
        FxSettings.listen(apply);
        sEdge.start();
        Log.i(TAG, "bar edge glow installed");
    }

    private static void pauseVis(boolean paused) {
        if (sVis != null) sVis.setPaused(paused);
        if (sEdge != null) sEdge.setPaused(paused);
    }

    /** Track = union of the tick column, grown to the capsule height. */
    private static void measureTrack(View widget, RectF track, float[] cx, VisRenderer r) {
        if (sTicks == null || sTicks.length < VisRenderer.TICKS) {
            track.setEmpty();
            return;
        }
        float tw = 0f, th = 0f, top = Float.MAX_VALUE, bottom = -Float.MAX_VALUE;
        int[] wp = new int[2];
        int[] tp = new int[2];
        widget.getLocationInWindow(wp);
        for (int i = 0; i < VisRenderer.TICKS; i++) {
            ImageView iv = sTicks[i];
            if (iv == null || iv.getWidth() == 0) {
                track.setEmpty();
                return;
            }
            iv.getLocationInWindow(tp);
            float l = tp[0] - wp[0];
            float t = tp[1] - wp[1];
            // the drawable's ink, not the view (views carry padding)
            float iw = iv.getDrawable() != null && iv.getDrawable().getIntrinsicWidth() > 0
                    ? Math.min(iv.getWidth(), iv.getDrawable().getIntrinsicWidth()) : iv.getWidth();
            float ih = iv.getDrawable() != null && iv.getDrawable().getIntrinsicHeight() > 0
                    ? Math.min(iv.getHeight(), iv.getDrawable().getIntrinsicHeight()) : iv.getHeight();
            cx[i] = l + iv.getWidth() / 2f;
            tw = Math.max(tw, Math.min(iw, 6f));
            th = Math.max(th, ih);
            top = Math.min(top, t + (iv.getHeight() - ih) / 2f);
            bottom = Math.max(bottom, t + (iv.getHeight() + ih) / 2f);
        }
        float sp = (cx[VisRenderer.TICKS - 1] - cx[0]) / (VisRenderer.TICKS - 1);
        float cy = (top + bottom) / 2f;
        float half = Math.max(th / 2f + 5f, 15f);
        track.set(cx[0] - sp / 2f, cy - half, cx[VisRenderer.TICKS - 1] + sp / 2f, cy + half);
        r.setTicks(cx, tw > 0 ? tw * 0.75f : 3f, th * 0.82f);
    }

    private static void applyStyle() {
        if (sVis == null) return;
        int s = FxSettings.style();
        sVis.renderer().setStyle(s);
        sVis.setEnabled(s != 0);
        if (sTicks != null) {
            for (ImageView iv : sTicks) {
                if (iv == null) continue;
                iv.animate().cancel();
                iv.animate().alpha(s == 0 ? 1f : 0f).setDuration(220L).start();
            }
        }
        sVis.kick();
    }

    private static void onVolume(int v, boolean external) {
        if (sVis != null) {
            sVis.renderer().setVolume(v / 32f, true);
            sVis.kick();
        }
        if (FxSettings.immersive() && sPanel) {
            if (sHidden) show();
            scheduleHide();
        }
    }

    /* ======================================================= window type */

    private static void hookWindowManager() {
        try {
            Class<?> wmi = Class.forName("android.view.WindowManagerImpl");
            XposedBridge.hookAllMethods(wmi, "addView", new XC_MethodHook() {
                @Override
                protected void beforeHookedMethod(MethodHookParam param) {
                    try {
                        onAddView(param);
                    } catch (Throwable t) {
                        Log.e(TAG, "addView hook", t);
                    }
                }
            });
            XposedBridge.hookAllMethods(wmi, "updateViewLayout", new XC_MethodHook() {
                @Override
                protected void beforeHookedMethod(MethodHookParam param) {
                    try {
                        if (sSwitching || param.args.length < 2 || param.args[0] != sRoot) return;
                        if (!(param.args[1] instanceof WindowManager.LayoutParams)) return;
                        WindowManager.LayoutParams lp = (WindowManager.LayoutParams) param.args[1];
                        if (lp.type == TYPE_NAV) {
                            // the app re-sent its own params: remember them as the original
                            sOrigLp = copy(lp);
                            if (sPanel) toPanel(lp);
                        }
                    } catch (Throwable t) {
                        Log.e(TAG, "updateViewLayout hook", t);
                    }
                }
            });
            XposedBridge.hookAllMethods(ViewGroup.class, "dispatchTouchEvent", new XC_MethodHook() {
                @Override
                protected void beforeHookedMethod(MethodHookParam param) {
                    if (param.thisObject != sRoot || sRoot == null) return;
                    MotionEvent ev = (MotionEvent) param.args[0];
                    int a = ev.getActionMasked();
                    if (a == MotionEvent.ACTION_DOWN) {
                        sTouching = true;
                        MAIN.removeCallbacks(HIDE);
                    } else if (a == MotionEvent.ACTION_UP || a == MotionEvent.ACTION_CANCEL) {
                        sTouching = false;
                        scheduleHide();
                    }
                }
            });
        } catch (Throwable t) {
            XposedBridge.log("AstraFx WindowManager hook err: " + t);
        }
    }

    private static void onAddView(XC_MethodHook.MethodHookParam param) {
        if (sSwitching || param.args.length < 2) return;
        if (!(param.args[1] instanceof WindowManager.LayoutParams)) return;
        WindowManager.LayoutParams lp = (WindowManager.LayoutParams) param.args[1];
        if (lp.type != TYPE_NAV) return;
        View root = (View) param.args[0];
        sRoot = root;
        sOrigLp = copy(lp);
        sWm = (WindowManager) param.thisObject;
        Context ctx = root.getContext();
        FxSettings.init(ctx);
        try {
            // test trigger for the bar animation (no touch needed): adb shell am broadcast
            // -a com.astra.fx.BAR --es do show|hide -p com.qf.navigationbar
            (ctx.getApplicationContext() != null ? ctx.getApplicationContext() : ctx).registerReceiver(
                    new android.content.BroadcastReceiver() {
                        @Override
                        public void onReceive(Context c, android.content.Intent i) {
                            String d = i.getStringExtra("do");
                            if ("show".equals(d)) {
                                show();
                            } else if ("hide".equals(d)) {
                                MAIN.removeCallbacks(HIDE);
                                hide();
                            }
                        }
                    }, new android.content.IntentFilter("com.astra.fx.BAR"));
        } catch (Throwable t) {
            Log.w(TAG, "bar test trigger: " + t);
        }
        try {
            AppFreeze.init(ctx.getApplicationContext() != null ? ctx.getApplicationContext() : ctx);
        } catch (Throwable t) {
            Log.w(TAG, "AppFreeze init: " + t);
        }
        sBarH = guessBarHeight(ctx, lp);
        if (FxSettings.immersive()) {
            toPanel(lp);
            sPanel = true;
            sHidden = false;
            sShownWritten = -1;
            MAIN.post(new Runnable() {
                @Override
                public void run() {
                    writeShown(true);
                }
            });
            Log.i(TAG, "nav bar added as floating panel, h=" + sBarH);
        } else {
            sPanel = false;
        }
    }

    private static int guessBarHeight(Context ctx, WindowManager.LayoutParams lp) {
        if (lp.height > 0) return lp.height;
        try {
            int id = ctx.getResources().getIdentifier("navigation_bar_height", "dimen", "android");
            int h = id != 0 ? ctx.getResources().getDimensionPixelSize(id) : 0;
            if (h > 20 && h < 200) return h;
        } catch (Throwable ignored) {
            // fall through
        }
        return 54;
    }

    private static WindowManager.LayoutParams copy(WindowManager.LayoutParams lp) {
        WindowManager.LayoutParams c = new WindowManager.LayoutParams();
        c.copyFrom(lp);
        c.type = lp.type;
        c.width = lp.width;
        c.height = lp.height;
        c.gravity = lp.gravity;
        c.x = lp.x;
        c.y = lp.y;
        c.format = lp.format;
        c.flags = lp.flags;
        return c;
    }

    private static void toPanel(WindowManager.LayoutParams lp) {
        lp.type = TYPE_NAV_PANEL;
        lp.width = WindowManager.LayoutParams.MATCH_PARENT;
        lp.height = sBarH;
        lp.gravity = Gravity.BOTTOM | Gravity.FILL_HORIZONTAL;
        lp.x = 0;
        lp.y = 0;
        lp.format = PixelFormat.TRANSLUCENT;
        lp.flags |= WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE
                | WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL
                | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN;
        if (sHidden) lp.flags |= WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE;
        else lp.flags &= ~WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE;
    }

    /** Re-add the bar window when the immersive switch changed. */
    private static void applyImmersive() {
        if (sRoot == null || sWm == null || sOrigLp == null) return;
        boolean want = FxSettings.immersive();
        if (want == sPanel) {
            if (want) scheduleHide();
            return;
        }
        sSwitching = true;
        try {
            MAIN.removeCallbacks(HIDE);
            sRoot.animate().cancel();
            sRoot.setTranslationY(0f);
            sHidden = false;
            WindowManager.LayoutParams lp = copy(sOrigLp);
            if (want) toPanel(lp);
            sWm.removeViewImmediate(sRoot);
            sWm.addView(sRoot, lp);
            sPanel = want;
            Log.i(TAG, "nav bar window -> " + (want ? "floating panel" : "stock navigation bar"));
        } catch (Throwable t) {
            Log.e(TAG, "switch window", t);
            // never leave the unit without a bar
            try {
                if (sRoot.getParent() == null) sWm.addView(sRoot, copy(sOrigLp));
                sPanel = false;
            } catch (Throwable t2) {
                Log.e(TAG, "restore window", t2);
            }
        } finally {
            sSwitching = false;
        }
        setPill(false);
        writeShown(true);
        if (sPanel) scheduleHide();
    }

    /* ========================================================= auto-hide */

    private static final Runnable HIDE = new Runnable() {
        @Override
        public void run() {
            if (!sTouching) hide();
        }
    };

    private static void scheduleHide() {
        MAIN.removeCallbacks(HIDE);
        if (sPanel && FxSettings.immersive() && !sTouching) MAIN.postDelayed(HIDE, FxSettings.hideMs());
    }

    /** Tell system_server (SystemServerFx) whether apps should leave room for the bar. */
    private static void writeShown(final boolean shown) {
        if (sRoot == null) return;
        final int v = shown ? 1 : 0;
        if (v == sShownWritten) return;
        sShownWritten = v;
        if (sIo == null) {
            android.os.HandlerThread t = new android.os.HandlerThread("AstraNavShown");
            t.start();
            sIo = new Handler(t.getLooper());
        }
        final android.content.ContentResolver cr = sRoot.getContext().getContentResolver();
        sIo.post(new Runnable() {
            @Override
            public void run() {
                try {
                    android.provider.Settings.Global.putInt(cr, FxSettings.SHOWN, v);
                } catch (Throwable t) {
                    Log.w(TAG, "nav shown: " + t);
                }
            }
        });
    }

    /*
     * Smoothness: an app resize (relayout + redraw of the app) and the bar's slide must
     * never share the same frames, the 7862 drops frames when they do. So:
     *   hide: the app grows first, behind the still standing bar; 130ms later, when it
     *         has redrawn, the bar slides away over finished content;
     *   show: the bar slides up over the app; when it has landed, the app shrinks
     *         behind it.
     * The visualizer pauses during a slide, so the bar's layer is not redrawn each frame.
     */
    private static final PathInterpolator SLIDE_IN = new PathInterpolator(0.05f, 0.7f, 0.1f, 1f);
    private static final PathInterpolator SLIDE_OUT = new PathInterpolator(0.3f, 0f, 0.8f, 0.15f);

    private static void hide() {
        if (sRoot == null || sHidden || !sPanel) return;
        sHidden = true;
        MAIN.removeCallbacks(SLIDE_DOWN);
        if (sFreeze != null) dropFreeze(sFreeze);
        cancelShowSlide();
        dropAppFreeze();
        if (FxSettings.safe()) {
            // safe area: the app keeps its size; the strip under it mirrors the app, the
            // bar just slides away (nothing re-lays out, so it is always smooth)
            writeShown(true);
            try {
                android.util.DisplayMetrics dm = new android.util.DisplayMetrics();
                sWm.getDefaultDisplay().getRealMetrics(dm);
                SafeStrip.show(sWm, sRoot.getContext(), dm.widthPixels, dm.heightPixels, sBarH);
            } catch (Throwable t) {
                Log.w(TAG, "safe strip: " + t);
            }
            MAIN.post(SLIDE_DOWN);
            return;
        }
        if (FxSettings.resize() && (appFreeze(false) || freeze(false))) return;
        // fallback: app grows behind the standing bar, then the bar slides
        writeShown(false);
        MAIN.postDelayed(SLIDE_DOWN, FxSettings.resize() ? 130L : 0L);
    }

    private static final Runnable SLIDE_DOWN = new Runnable() {
        @Override
        public void run() {
            if (!sHidden || sRoot == null) return;
            final View root = sRoot;
            pauseVis(true);
            root.animate().cancel();
            root.setLayerType(View.LAYER_TYPE_HARDWARE, null);
            root.animate().translationY(root.getHeight() + 2f).setDuration(300L).setInterpolator(SLIDE_OUT)
                    .setListener(new AnimatorListenerAdapter() {
                        @Override
                        public void onAnimationEnd(Animator a) {
                            root.animate().setListener(null);
                            root.setLayerType(View.LAYER_TYPE_NONE, null);
                            if (!sHidden) return;
                            setTouchable(false);
                        }
                    }).start();
            MAIN.postDelayed(new Runnable() {
                @Override
                public void run() {
                    if (sHidden) setPill(true);
                }
            }, 200L);
        }
    };

    /* ------------------------------------------------ freeze-frame grow */

    /*
     * The app cannot be animated while it resizes (it relayouts and redraws in one
     * jump, and the 7862 drops frames doing so). So the jump is hidden:
     *   1. a screenshot of the app area goes up in a window over it (looks identical),
     *   2. behind it the real app resizes to the full screen and redraws, unseen,
     *   3. then, on the GPU only, the picture stretches down to the full height while
     *      the bar slides away exactly under its bottom edge; motion blur trails the
     *      moving content, and the picture fades over to the live app at the end.
     */
    private static final PathInterpolator CALM = new PathInterpolator(0.4f, 0f, 0.2f, 1f);
    private static final long MOVE_MS = 320L;
    private static FreezeView sFreeze;

    /**
     * show=false: the bar goes away, the frozen app picture stretches down after it.
     * show=true : the bar comes up, the frozen full-screen picture squeezes up with it.
     * Behind the picture the real app resizes at once; the picture fades over to it once
     * the app has had time to redraw (from 55% of the move on).
     */
    /* ------------------------------------------- follow-along resize (AppFreeze) */

    private static AppFreeze sAF;

    /** The activity in front (the bar runs as the system uid, so this is allowed). */
    private static String topComponent(Context c) {
        try {
            android.app.ActivityManager am = (android.app.ActivityManager) c.getSystemService(Context.ACTIVITY_SERVICE);
            java.util.List<android.app.ActivityManager.RunningTaskInfo> t = am.getRunningTasks(1);
            if (t != null && !t.isEmpty() && t.get(0).topActivity != null) {
                return t.get(0).topActivity.flattenToShortString();
            }
        } catch (Throwable ignored) {
        }
        return null;
    }

    private static void dropAppFreeze() {
        if (sAF != null) {
            sAF.drop();
            sAF = null;
        }
    }

    /**
     * The app seems to resize together with the bar: every part of it slides to where it
     * will be, no stretch, no fade. Returns false when the app layer cannot be captured.
     */
    private static boolean appFreeze(final boolean show) {
        final View root = sRoot;
        if (root == null || sWm == null) return false;
        android.util.DisplayMetrics dm = new android.util.DisplayMetrics();
        sWm.getDefaultDisplay().getRealMetrics(dm);
        final AppFreeze f;
        try {
            sSwitching = true;
            f = AppFreeze.begin(sWm, root.getContext(), dm.widthPixels, dm.heightPixels, sBarH, show,
                    topComponent(root.getContext()));
        } finally {
            sSwitching = false;
        }
        if (f == null) return false;
        sAF = f;
        if (!show) pauseVis(true);
        f.whenShown(new Runnable() {
            @Override
            public void run() {
                if (sAF != f) return;
                // showing: the app is resized only once the bar is up (see slideWith), so
                // it does not re-lay itself out during the animation on this slow chip
                if (show) return;
                writeShown(false);
                {
                    f.awaitAfter(new Runnable() {
                        @Override
                        public void run() {
                            if (sAF == f && sHidden) slideWith(f, false);
                        }
                    });
                }
            }
        });
        if (show) slideWith(f, true);              // a touch must answer at once
        return true;
    }

    private static android.animation.ValueAnimator sShowAnim;
    private static int sShowToken;
    private static float sShowP;

    // while showing: the bar's window surface is moved by the compositor (SfMove), not
    // drawn again each frame; sBarFrom is where it started
    private static android.view.SurfaceControl sBarSc;
    private static float sBarFrom, sBarY;

    /** A slide that moved the surface stops here: its offset becomes view translation. */
    private static void settleBar() {
        if (sBarSc != null) releaseBarSurface(sBarY);
    }
    private static final android.view.SurfaceControl.Transaction sTx = new android.view.SurfaceControl.Transaction();

    /** Back to plain view translation, at y. */
    private static void releaseBarSurface(float y) {
        final android.view.SurfaceControl sc = sBarSc;
        if (sc == null) return;
        sBarSc = null;
        if (sRoot != null) sRoot.setTranslationY(y);
        Runnable reset = new Runnable() {
            @Override
            public void run() {
                if (sBarSc == sc) return;      // a new slide owns the surface now
                android.view.SurfaceControl.Transaction t = new android.view.SurfaceControl.Transaction();
                SfMove.setPosition(t, sc, 0, 0);
                t.apply();
            }
        };
        // with y == 0 the content is already where it ends: reset now; else after the view
        // has drawn at y (else the bar would sit at the top for a frame)
        if (y == 0f) reset.run();
        else MAIN.postDelayed(reset, 34L);
    }

    private static void cancelShowSlide() {
        settleBar();
        sShowToken++;
        if (sShowAnim != null) {
            android.animation.ValueAnimator a = sShowAnim;
            sShowAnim = null;
            a.removeAllListeners();
            a.removeAllUpdateListeners();
            a.cancel();
        }
    }

    /**
     * Showing: the bar moves at once (nothing slow before its first frame). The picture of
     * the app is made on the worker and joins the slide when ready; the app is resized
     * only after the slide, behind the picture, then the picture goes.
     */
    private static boolean showWithFreeze() {
        final View root = sRoot;
        if (root == null || sWm == null || !AppFreeze.available(root.getContext())) return false;
        cancelShowSlide();
        final int token = sShowToken;
        android.util.DisplayMetrics dm = new android.util.DisplayMetrics();
        sWm.getDefaultDisplay().getRealMetrics(dm);
        final float from = root.getTranslationY();
        root.animate().cancel();
        // no hardware layer: moving the root is a render-node property; a layer would be
        // repainted whole every time anything in the bar redraws
        sShowP = 0f;
        final android.animation.ValueAnimator va = android.animation.ValueAnimator.ofFloat(0f, 1f);
        va.setDuration(MOVE_MS);
        va.setInterpolator(CALM);
        va.addUpdateListener(new android.animation.ValueAnimator.AnimatorUpdateListener() {
            @Override
            public void onAnimationUpdate(android.animation.ValueAnimator a) {
                float p = (Float) a.getAnimatedValue();
                sShowP = p;
                final AppFreeze f = sAF;
                if (sBarSc != null) {
                    // bar and app parts in one compositor transaction: same frame, no redraw
                    sBarY = from * (1f - p);
                    SfMove.setPosition(sTx, sBarSc, 0, sBarY);
                    if (f != null && f.layered()) f.layersAt(sTx, p);
                    sTx.apply();
                } else {
                    root.setTranslationY(from * (1f - p));
                    if (f != null && f.layered()) {
                        f.layersAt(sTx, p);
                        sTx.apply();
                    }
                }
                if (f != null) f.setProgress(p);
            }
        });
        va.addListener(new AnimatorListenerAdapter() {
            @Override
            public void onAnimationEnd(Animator a) {
                if (sShowAnim != va) return;
                sShowAnim = null;
                if (sHidden) return;
                releaseBarSurface(0f);
                root.setTranslationY(0f);
                // touchable (a full relayout, ~40 ms) two frames later: the landing frame
                // itself must be drawn on time
                MAIN.postDelayed(new Runnable() {
                    @Override
                    public void run() {
                        if (!sHidden) setTouchable(true);
                    }
                }, 40L);
                writeShown(true);               // ensure app has new size
                final AppFreeze f = sAF;
                if (f != null) {
                    f.crossfade(160L, CALM);
                    finishAppFreeze(f, 0);
                }
                pauseVis(false);
                if (sEdge != null) sEdge.renderer().ignite();
                if (sVis != null) sVis.kick();
            }
        });
        sShowAnim = va;
        // the bar waits for the picture (~60 ms): then the app's bottom rides exactly on
        // the bar from the first frame instead of catching up (which looked squeezed)
        final Runnable go = new Runnable() {
            @Override
            public void run() {
                if (sShowAnim != va || va.isStarted() || token != sShowToken || sHidden) return;
                // move the window surface instead of the view: the bar is then not drawn
                // again for each frame (the GPU here cannot draw it and the picture in time)
                android.view.SurfaceControl sc = SfMove.surfaceOf(root);
                if (sc != null && from != 0f) {
                    android.view.SurfaceControl.Transaction t = new android.view.SurfaceControl.Transaction();
                    if (SfMove.setPosition(t, sc, 0, from)) {
                        t.apply();                  // first the surface down...
                        root.setTranslationY(0f);   // ...then the content up: never seen at 0
                        sBarSc = sc;
                        sBarFrom = from;
                        sBarY = from;
                    }
                }
                va.start();
            }
        };
        // Start sliding the bar immediately with zero delay; FreezeView joins in
        // ~15ms and triggers the app resize unseen behind it while the bar rises.
        go.run();
        AppFreeze.beginShowAsync(sWm, root.getContext(), dm.widthPixels, dm.heightPixels, sBarH,
                new AppFreeze.Ready() {
                    @Override
                    public void done(AppFreeze f) {
                        if (f == null) {
                            return;
                        }
                        if (token != sShowToken || sHidden || sShowAnim == null) {
                            f.drop();         // too late or cancelled: the app was not resized
                            return;
                        }
                        sAF = f;
                        f.setProgress(sShowP);
                        writeShown(true);
                    }
                });
        return true;
    }

    private static void slideWith(final AppFreeze f, final boolean show) {
        final View root = sRoot;
        if (root == null) {
            dropAppFreeze();
            return;
        }
        final float from = root.getTranslationY();
        final float to = show ? 0f : sBarH + 2f;
        root.animate().cancel();
        settleBar();
        // hiding: bar surface and app parts move in the compositor, nothing is drawn per
        // frame (on this GPU the drawn version dropped frames)
        final android.view.SurfaceControl bsc = show ? null : SfMove.surfaceOf(root);
        final boolean sf = bsc != null && from == 0f;
        if (sf) {
            f.buildHideLayers();
            sBarSc = bsc;
            sBarFrom = from;
            sBarY = from;
        } else {
            root.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        }
        final android.animation.ValueAnimator va = android.animation.ValueAnimator.ofFloat(0f, 1f);
        va.setDuration(MOVE_MS);
        va.setInterpolator(CALM);
        va.addUpdateListener(new android.animation.ValueAnimator.AnimatorUpdateListener() {
            @Override
            public void onAnimationUpdate(android.animation.ValueAnimator a) {
                if (sAF != f) {
                    a.cancel();
                    return;
                }
                float p = (Float) a.getAnimatedValue();
                float y = from + (to - from) * p;
                if (sf && sBarSc == bsc) {
                    sBarY = y;
                    SfMove.setPosition(sTx, bsc, 0, y);
                    if (f.layered()) f.layersAt(sTx, 1f - p);
                    sTx.apply();
                } else if (!sf) {
                    root.setTranslationY(y);
                }
                f.setProgress(p);
            }
        });
        va.addListener(new AnimatorListenerAdapter() {
            boolean cancelled;

            @Override
            public void onAnimationCancel(Animator a) {
                cancelled = true;
                if (sf && sBarSc == bsc) settleBar();
            }

            @Override
            public void onAnimationEnd(Animator a) {
                if (!sf) root.setLayerType(View.LAYER_TYPE_NONE, null);
                if (sf && sBarSc == bsc) releaseBarSurface(to);   // offset -> translation
                if (cancelled || sAF != f) return;
                if (show) {
                    long e0 = android.os.SystemClock.uptimeMillis();
                    root.setTranslationY(0f);
                    setTouchable(true);
                    writeShown(true);
                    f.crossfade(160L, CALM);
                    long e1 = android.os.SystemClock.uptimeMillis();
                    pauseVis(false);
                    if (sEdge != null) sEdge.renderer().ignite();
                    if (sVis != null) sVis.kick();
                    Log.i(TAG, "show end timing: resize " + (e1 - e0) + "ms, vis "
                            + (android.os.SystemClock.uptimeMillis() - e1) + "ms");
                } else {
                    setTouchable(false);
                    setPill(true);
                    f.crossfade(160L, CALM);
                }
                finishAppFreeze(f, 0);
            }
        });
        va.start();
    }

    /** The picture goes once the app below has drawn its new size (at most ~0.3 s more). */
    private static void finishAppFreeze(final AppFreeze f, final int tries) {
        if (sAF != f) return;
        if (f.finished() || tries >= 45) {
            long d0 = android.os.SystemClock.uptimeMillis();
            dropAppFreeze();
            Log.i(TAG, "freeze drop " + (android.os.SystemClock.uptimeMillis() - d0) + "ms");
            return;
        }
        MAIN.postDelayed(new Runnable() {
            @Override
            public void run() {
                finishAppFreeze(f, tries + 1);
            }
        }, 16L);
    }

    private static boolean freeze(final boolean show) {
        final View root = sRoot;
        if (root == null || sWm == null) return false;
        android.util.DisplayMetrics dm = new android.util.DisplayMetrics();
        sWm.getDefaultDisplay().getRealMetrics(dm);
        final int w = dm.widthPixels, h = dm.heightPixels;
        final int fromH = show ? h : h - sBarH;
        final int toH = show ? h - sBarH : h;
        android.graphics.Bitmap shot = screenshot(w, fromH);
        if (shot == null) return false;
        final FreezeView fv = new FreezeView(root.getContext(), shot, fromH, toH);
        WindowManager.LayoutParams lp = new WindowManager.LayoutParams(
                WindowManager.LayoutParams.MATCH_PARENT, h, TYPE_NAV_PANEL,
                WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE
                        | WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE
                        | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN
                        | WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS
                        | WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED,
                PixelFormat.TRANSLUCENT);
        lp.gravity = Gravity.TOP | Gravity.LEFT;
        lp.setTitle("AstraNavFreeze");
        try {
            sSwitching = true;
            sWm.addView(fv, lp);
        } catch (Throwable t) {
            Log.w(TAG, "freeze window: " + t);
            return false;
        } finally {
            sSwitching = false;
        }
        sFreeze = fv;
        if (!show) pauseVis(true);
        // as soon as the picture is on screen: resize the app behind it and move
        fv.getViewTreeObserver().addOnDrawListener(new android.view.ViewTreeObserver.OnDrawListener() {
            boolean done;

            @Override
            public void onDraw() {
                if (done) return;
                done = true;
                MAIN.post(new Runnable() {
                    @Override
                    public void run() {
                        if (sFreeze != fv || sHidden == show) {
                            dropFreeze(fv);
                            return;
                        }
                        writeShown(show);
                        move(fv, show);
                    }
                });
            }
        });
        return true;
    }

    private static void move(final FreezeView fv, final boolean show) {
        final View root = sRoot;
        if (root == null) {
            dropFreeze(fv);
            return;
        }
        final float from = root.getTranslationY();
        final float to = show ? 0f : sBarH + 2f;
        root.animate().cancel();
        root.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        final android.animation.ValueAnimator va = android.animation.ValueAnimator.ofFloat(0f, 1f);
        va.setDuration(MOVE_MS);
        va.setInterpolator(CALM);
        va.addUpdateListener(new android.animation.ValueAnimator.AnimatorUpdateListener() {
            @Override
            public void onAnimationUpdate(android.animation.ValueAnimator a) {
                float p = (Float) a.getAnimatedValue();
                float t = a.getAnimatedFraction();
                root.setTranslationY(from + (to - from) * p);
                fv.set(p, 1f);
            }
        });
        va.addListener(new AnimatorListenerAdapter() {
            @Override
            public void onAnimationEnd(Animator a) {
                root.setLayerType(View.LAYER_TYPE_NONE, null);
                dropFreeze(fv);
                if (show) {
                    if (sHidden) return;
                    setTouchable(true);
                    pauseVis(false);
                    if (sEdge != null) sEdge.renderer().ignite();
                    if (sVis != null) sVis.kick();
                } else {
                    if (!sHidden) return;
                    setTouchable(false);
                    setPill(true);
                }
            }
        });
        fv.mAnim = va;
        va.start();
    }

    private static void dropFreeze(FreezeView fv) {
        if (sFreeze == fv) sFreeze = null;
        if (fv.mAnim != null) {
            android.animation.ValueAnimator va = fv.mAnim;
            fv.mAnim = null;
            va.removeAllListeners();
            va.removeAllUpdateListeners();
            va.cancel();
        }
        try {
            sSwitching = true;
            sWm.removeViewImmediate(fv);
        } catch (Throwable ignored) {
        } finally {
            sSwitching = false;
        }
        fv.release();
    }

    private static android.graphics.Bitmap screenshot(int w, int h) {
        try {
            Class<?> sc = Class.forName("android.view.SurfaceControl");
            android.graphics.Rect crop = new android.graphics.Rect(0, 0, w, h);
            try {
                java.lang.reflect.Method m = sc.getMethod("screenshot", android.graphics.Rect.class,
                        int.class, int.class, int.class);
                return (android.graphics.Bitmap) m.invoke(null, crop, w, h, 0);
            } catch (NoSuchMethodException e) {
                java.lang.reflect.Method m = sc.getMethod("screenshot", android.graphics.Rect.class,
                        int.class, int.class, boolean.class, int.class);
                return (android.graphics.Bitmap) m.invoke(null, crop, w, h, false, 0);
            }
        } catch (Throwable t) {
            Log.w(TAG, "screenshot: " + t);
            return null;
        }
    }

    /** The frozen app picture: its bottom edge goes from fromH to toH, a light blur trails it. */
    private static final class FreezeView extends View {
        android.animation.ValueAnimator mAnim;
        private android.graphics.Bitmap mBmp;
        private final int mFromH, mToH, mTopKeep;
        private final Paint mP = new Paint(Paint.FILTER_BITMAP_FLAG);
        private final android.graphics.Rect mSrc = new android.graphics.Rect();
        private final android.graphics.RectF mDst = new android.graphics.RectF();
        private float mPos, mAlpha = 1f, mPrev, mVel;
        private long mPrevNs;

        FreezeView(Context c, android.graphics.Bitmap b, int fromH, int toH) {
            super(c);
            mBmp = b;
            mFromH = fromH;
            mToH = toH;
            int id = c.getResources().getIdentifier("status_bar_height", "dimen", "android");
            mTopKeep = Math.min(fromH / 3, id != 0 ? c.getResources().getDimensionPixelSize(id) : 65);
        }

        void set(float p, float alpha) {
            long ns = System.nanoTime();
            if (mPrevNs != 0L) {
                float dt = (ns - mPrevNs) / 1e9f;
                if (dt > 0.001f) mVel += ((p - mPrev) / dt - mVel) * 0.5f;
            }
            mPrevNs = ns;
            mPrev = p;
            mPos = p;
            mAlpha = alpha;
            invalidate();
        }

        void release() {
            mBmp = null;
        }

        private float bottom(float p) {
            return mFromH + (mToH - mFromH) * p;
        }

        @Override
        protected void onDraw(Canvas c) {
            android.graphics.Bitmap b = mBmp;
            if (b == null) return;
            // unscaled, never faded: just cut off at the bar's top edge
            int clip = Math.round(Math.min(mFromH, bottom(mPos)));
            if (clip <= 0) return;
            mSrc.set(0, 0, b.getWidth(), clip);
            mDst.set(0, 0, b.getWidth(), clip);
            c.drawBitmap(b, mSrc, mDst, mP);
        }
    }

    private static void show() {
        if (sRoot == null || !sHidden) return;
        settleBar();
        SafeStrip.pause();
        sHidden = false;
        MAIN.removeCallbacks(SLIDE_DOWN);
        if (sFreeze != null) dropFreeze(sFreeze);
        long t0 = android.os.SystemClock.uptimeMillis();
        // NOT setTouchable(true) here: changing the window flags re-lays out the whole
        // bar (~40 ms on this chip) = dropped frames at the start of the slide. It is done
        // when the bar has landed (see the slide ends below).
        long t1 = android.os.SystemClock.uptimeMillis();
        setPill(false);
        if (sFreeze != null) dropFreeze(sFreeze);
        dropAppFreeze();
        long t2 = android.os.SystemClock.uptimeMillis();
        if (FxSettings.resize() && sShownWritten == 0 && (showWithFreeze() || freeze(true))) {
            Log.i(TAG, "show timing: touchable " + (t1 - t0) + "ms, pill " + (t2 - t1)
                    + "ms, freeze " + (android.os.SystemClock.uptimeMillis() - t2) + "ms");
            scheduleHide();
            return;
        }
        final View root = sRoot;
        root.animate().cancel();
        root.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        root.animate().translationY(0f).setDuration(280L).setInterpolator(SLIDE_IN)
                .setListener(new AnimatorListenerAdapter() {
                    @Override
                    public void onAnimationEnd(Animator a) {
                        root.animate().setListener(null);
                        root.setLayerType(View.LAYER_TYPE_NONE, null);
                        if (sHidden) return;
                        setTouchable(true);
                        writeShown(true);     // landed: now the app makes room
                        pauseVis(false);
                        if (sEdge != null) sEdge.renderer().ignite();
                        if (sVis != null) sVis.kick();
                    }
                }).start();
        scheduleHide();
    }

    private static void setTouchable(boolean touchable) {
        try {
            WindowManager.LayoutParams lp = (WindowManager.LayoutParams) sRoot.getLayoutParams();
            int f = lp.flags;
            if (touchable) lp.flags &= ~WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE;
            else lp.flags |= WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE;
            if (f != lp.flags) {
                sSwitching = true;
                try {
                    sWm.updateViewLayout(sRoot, lp);
                } finally {
                    sSwitching = false;
                }
            }
        } catch (Throwable t) {
            Log.w(TAG, "touchable: " + t);
        }
    }

    private static void setPill(boolean visible) {
        if (sWm == null || sRoot == null) return;
        if (visible && sPill == null) {
            sPill = new PillView(sRoot.getContext());
        }
        if (sPill == null) return;
        if (visible && !sPillAdded) {
            WindowManager.LayoutParams lp = new WindowManager.LayoutParams(
                    WindowManager.LayoutParams.MATCH_PARENT, PILL_H, TYPE_NAV_PANEL,
                    WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE
                            | WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL
                            | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN,
                    PixelFormat.TRANSLUCENT);
            lp.gravity = Gravity.BOTTOM | Gravity.FILL_HORIZONTAL;
            lp.setTitle("AstraNavPill");
            try {
                sSwitching = true;
                sWm.addView(sPill, lp);
                sPillAdded = true;
            } catch (Throwable t) {
                Log.e(TAG, "pill add", t);
            } finally {
                sSwitching = false;
            }
        }
        if (!sPillAdded) return;
        sPill.reveal(visible);
    }

    /* ================================================================ pill */

    /**
     * The handle, like Android's gesture bar: a calm white pill on the bottom
     * edge. It rises in from below the screen edge when the bar has gone and
     * sinks back when the bar returns. No music on it. Full-width touch strip, so
     * a swipe up from anywhere on the edge works; a tap on it works too.
     */
    private static final class PillView extends View implements Choreographer.FrameCallback {
        private static final float W = 120f, H = 5f, LIFT = 9f;   // px, bottom gap of the pill
        private final Paint mPill = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint mShade = new Paint(Paint.ANTI_ALIAS_FLAG);
        private float mDownY;
        private float mPress;        // 0..1, spring
        private float mPressV;
        private boolean mDown;
        private boolean mFraming;
        private long mLast;

        PillView(Context ctx) {
            super(ctx);
            mPill.setColor(0xF2FFFFFF);
            // a soft dark halo keeps the white readable on light app content
            mShade.setColor(0x38000000);
            mShade.setMaskFilter(new android.graphics.BlurMaskFilter(4f, android.graphics.BlurMaskFilter.Blur.NORMAL));
            setLayerType(LAYER_TYPE_SOFTWARE, mShade);   // BlurMaskFilter needs it; the view is tiny
            setVisibility(GONE);
        }

        void reveal(boolean on) {
            animate().cancel();
            float off = LIFT + H + 8f;      // fully below the screen edge
            if (on) {
                setVisibility(VISIBLE);
                if (getAlpha() < 0.05f) setTranslationY(off);
                setAlpha(1f);
                animate().translationY(0f).setDuration(360L).setInterpolator(EASE_OUT)
                        .setListener(null).start();
            } else if (getVisibility() == VISIBLE) {
                animate().translationY(off).setDuration(180L).setInterpolator(EASE_IN)
                        .setListener(new AnimatorListenerAdapter() {
                            @Override
                            public void onAnimationEnd(Animator a) {
                                animate().setListener(null);
                                if (!sHidden) {
                                    setAlpha(0f);
                                    setVisibility(GONE);
                                }
                            }
                        }).start();
            }
        }

        private void frame() {
            if (mFraming) return;
            mFraming = true;
            mLast = 0L;
            Choreographer.getInstance().postFrameCallback(this);
        }

        @Override
        public void doFrame(long ns) {
            mFraming = false;
            float dt = mLast == 0L ? 1f / 60f : Math.min(0.05f, (ns - mLast) / 1e9f);
            mLast = ns;
            // critically damped spring towards pressed / released
            float target = mDown ? 1f : 0f;
            float k = 420f, c = 2f * (float) Math.sqrt(k);
            mPressV += ((target - mPress) * k - mPressV * c) * dt;
            mPress += mPressV * dt;
            invalidate();
            if (Math.abs(target - mPress) > 0.002f || Math.abs(mPressV) > 0.01f) {
                mFraming = true;
                Choreographer.getInstance().postFrameCallback(this);
            } else {
                mPress = target;
                mPressV = 0f;
            }
        }

        @Override
        protected void onDraw(Canvas c) {
            float w = getWidth(), h = getHeight();
            float pw = W * (1f + 0.18f * mPress);
            float ph = H + 1f * mPress;
            float cx = w / 2f, cy = h - LIFT - H / 2f - 3f * mPress;
            float r = ph / 2f;
            c.drawRoundRect(cx - pw / 2f - 1f, cy - ph / 2f - 1f, cx + pw / 2f + 1f, cy + ph / 2f + 1f, r + 1f, r + 1f, mShade);
            c.drawRoundRect(cx - pw / 2f, cy - ph / 2f, cx + pw / 2f, cy + ph / 2f, r, r, mPill);
        }

        @Override
        public boolean onTouchEvent(MotionEvent ev) {
            switch (ev.getActionMasked()) {
                case MotionEvent.ACTION_DOWN:
                    mDownY = ev.getRawY();
                    mDown = true;
                    frame();
                    return true;
                case MotionEvent.ACTION_MOVE:
                    if (mDownY - ev.getRawY() > 4f) {
                        mDown = false;
                        frame();
                        show();
                    }
                    return true;
                case MotionEvent.ACTION_UP:
                case MotionEvent.ACTION_CANCEL:
                    boolean was = mDown;
                    mDown = false;
                    frame();
                    if (was && ev.getActionMasked() == MotionEvent.ACTION_UP) show();
                    return true;
                default:
                    return true;
            }
        }
    }

    /* ============================================================ helpers */

    static Object getField(Object o, String name) throws Exception {
        Class<?> c = o.getClass();
        while (c != null) {
            try {
                Field f = c.getDeclaredField(name);
                f.setAccessible(true);
                return f.get(o);
            } catch (NoSuchFieldException e) {
                c = c.getSuperclass();
            }
        }
        throw new NoSuchFieldException(name);
    }
}
