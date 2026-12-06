package com.astra.systemui.motion;

import android.animation.ValueAnimator;
import android.content.Context;
import android.database.ContentObserver;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.PixelFormat;
import android.graphics.Point;
import android.graphics.RectF;
import android.net.Uri;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.provider.Settings;
import android.view.Gravity;
import android.view.InputChannel;
import android.view.InputDevice;
import android.view.InputEvent;
import android.view.InputEventReceiver;
import android.view.KeyCharacterMap;
import android.view.KeyEvent;
import android.view.MotionEvent;
import android.view.View;
import android.view.WindowManager;
import android.view.animation.DecelerateInterpolator;
import android.view.animation.OvershootInterpolator;

import java.lang.reflect.Method;

import de.robv.android.xposed.XposedBridge;

/**
 * Pixel-style edge swipe, running inside SystemUI.
 *
 * A gesture input monitor (the same mechanism as AOSP's EdgeBackGestureHandler)
 * sees every touch without taking it from the app. Only when a swipe that
 * started on the screen edge moves inward does it pilfer the pointers and show
 * the arrow; a tap on the edge still reaches the app.
 *
 *   astra_edge_back   1 edge swipes on (default), 0 off
 *   astra_edge_right  0 right edge = forward (default), 1 = back (like Pixel), 2 = off
 */
final class EdgeBackFx {

    static final String KEY_ON = "astra_edge_back";
    static final String KEY_RIGHT = "astra_edge_right";

    private static boolean sStarted;

    private final Context ctx;
    private final Handler main = new Handler(Looper.getMainLooper());
    private final WindowManager wm;
    private final float dp;
    private final int edgePx;
    private final int slopPx;
    private final int triggerPx;
    private final int bottomExclPx;

    private volatile boolean enabled = true;
    private volatile int rightMode = 0;

    private Object monitor;          // android.view.InputMonitor (hidden)
    private InputEventReceiver receiver;

    private ArrowView arrow;
    private WindowManager.LayoutParams arrowLp;
    private boolean arrowAdded;

    // gesture state
    private boolean tracking;
    private boolean committed;
    private boolean leftEdge;
    private float downX, downY;
    private boolean armedHaptic;

    static synchronized void start(Context appCtx) {
        if (sStarted) return;
        sStarted = true;
        try {
            new EdgeBackFx(appCtx).init();
        } catch (Throwable t) {
            XposedBridge.log("AstraFx edge: start failed: " + t);
        }
    }

    private EdgeBackFx(Context c) {
        ctx = c;
        wm = (WindowManager) c.getSystemService(Context.WINDOW_SERVICE);
        dp = c.getResources().getDisplayMetrics().density;
        edgePx = Math.round(26 * dp);
        slopPx = Math.round(6 * dp);
        triggerPx = Math.round(70 * dp);
        bottomExclPx = Math.round(60 * dp);
    }

    private void init() throws Throwable {
        loadSettings();
        ContentObserver obs = new ContentObserver(main) {
            @Override
            public void onChange(boolean self, Uri uri) {
                loadSettings();
            }
        };
        ctx.getContentResolver().registerContentObserver(Settings.Global.getUriFor(KEY_ON), false, obs);
        ctx.getContentResolver().registerContentObserver(Settings.Global.getUriFor(KEY_RIGHT), false, obs);

        Class<?> imCls = Class.forName("android.hardware.input.InputManager");
        Object im = imCls.getMethod("getInstance").invoke(null);
        monitor = imCls.getMethod("monitorGestureInput", String.class, int.class)
                .invoke(im, "astra-edge-swipe", 0);
        InputChannel ch = (InputChannel) monitor.getClass().getMethod("getInputChannel").invoke(monitor);
        receiver = new InputEventReceiver(ch, Looper.getMainLooper()) {
            @Override
            public void onInputEvent(InputEvent event) {
                try {
                    if (event instanceof MotionEvent) onMotion((MotionEvent) event);
                } catch (Throwable t) {
                    XposedBridge.log("AstraFx edge: " + t);
                } finally {
                    finishInputEvent(event, false);
                }
            }
        };
        ensureArrow();   // added up front: the first swipe must not wait on addView
        XposedBridge.log("AstraFx edge: gesture monitor up (edge " + edgePx + "px)");
    }

    private void loadSettings() {
        try {
            enabled = Settings.Global.getInt(ctx.getContentResolver(), KEY_ON, 1) != 0;
            rightMode = Settings.Global.getInt(ctx.getContentResolver(), KEY_RIGHT, 0);
        } catch (Throwable ignored) {
        }
    }

    private Point screen() {
        Point p = new Point();
        wm.getDefaultDisplay().getRealSize(p);
        return p;
    }

    private void onMotion(MotionEvent e) {
        int action = e.getActionMasked();
        if (action == MotionEvent.ACTION_DOWN) {
            tracking = false;
            committed = false;
            if (!enabled) return;
            Point s = screen();
            float x = e.getRawX(), y = e.getRawY();
            if (y > s.y - bottomExclPx) return;
            if (x <= edgePx) {
                leftEdge = true;
            } else if (x >= s.x - edgePx && rightMode != 2) {
                leftEdge = false;
            } else {
                return;
            }
            tracking = true;
            downX = x;
            downY = y;
            return;
        }
        if (!tracking) return;
        if (action == MotionEvent.ACTION_POINTER_DOWN) {
            if (committed) cancelArrow();
            tracking = false;
            return;
        }
        float dx = leftEdge ? e.getRawX() - downX : downX - e.getRawX();
        float dy = Math.abs(e.getRawY() - downY);
        if (action == MotionEvent.ACTION_MOVE) {
            if (!committed) {
                if (dy > slopPx * 2 && dy > dx) {
                    tracking = false;   // vertical scroll near the edge: leave it to the app
                    return;
                }
                if (dx > slopPx && dx > dy) {
                    committed = true;
                    armedHaptic = false;
                    pilfer();
                    showArrow(e.getRawY());
                }
            }
            if (committed) {
                float p = Math.max(0f, Math.min(1.2f, dx / triggerPx));
                arrow.setDrag(dx, p, e.getRawY());
                if (p >= 1f && !armedHaptic) {
                    armedHaptic = true;
                    arrow.performHapticFeedback(android.view.HapticFeedbackConstants.KEYBOARD_TAP);
                } else if (p < 0.9f) {
                    armedHaptic = false;
                }
            }
            return;
        }
        if (action == MotionEvent.ACTION_UP) {
            tracking = false;
            if (!committed) return;
            committed = false;
            if (dx >= triggerPx) {
                boolean back = leftEdge || rightMode == 1;
                sendKey(back ? KeyEvent.KEYCODE_BACK : KeyEvent.KEYCODE_FORWARD);
                arrow.fling();
            } else {
                cancelArrow();
            }
            return;
        }
        if (action == MotionEvent.ACTION_CANCEL) {
            tracking = false;
            if (committed) cancelArrow();
            committed = false;
        }
    }

    private void pilfer() {
        try {
            monitor.getClass().getMethod("pilferPointers").invoke(monitor);
        } catch (Throwable t) {
            XposedBridge.log("AstraFx edge: pilfer " + t);
        }
    }

    private void sendKey(int code) {
        try {
            Class<?> imCls = Class.forName("android.hardware.input.InputManager");
            Object im = imCls.getMethod("getInstance").invoke(null);
            Method inject = imCls.getMethod("injectInputEvent", InputEvent.class, int.class);
            long now = SystemClock.uptimeMillis();
            int flags = KeyEvent.FLAG_FROM_SYSTEM | KeyEvent.FLAG_VIRTUAL_HARD_KEY;
            KeyEvent down = new KeyEvent(now, now, KeyEvent.ACTION_DOWN, code, 0, 0,
                    KeyCharacterMap.VIRTUAL_KEYBOARD, 0, flags, InputDevice.SOURCE_KEYBOARD);
            KeyEvent up = new KeyEvent(now, now, KeyEvent.ACTION_UP, code, 0, 0,
                    KeyCharacterMap.VIRTUAL_KEYBOARD, 0, flags, InputDevice.SOURCE_KEYBOARD);
            inject.invoke(im, down, 0);
            inject.invoke(im, up, 0);
        } catch (Throwable t) {
            XposedBridge.log("AstraFx edge: inject " + t);
        }
    }

    // ---- arrow panel ----

    private void ensureArrow() {
        if (arrowAdded) return;
        arrow = new ArrowView(ctx, dp);
        arrowLp = new WindowManager.LayoutParams(
                Math.round(110 * dp), Math.round(160 * dp),
                2024 /* TYPE_NAVIGATION_BAR_PANEL */,
                WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE
                        | WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE
                        | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN
                        | WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS
                        | WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED,
                PixelFormat.TRANSLUCENT);
        arrowLp.setTitle("AstraEdgeArrow");
        arrowLp.gravity = Gravity.TOP | Gravity.LEFT;
        arrow.setVisibility(View.INVISIBLE);
        wm.addView(arrow, arrowLp);
        arrowAdded = true;
    }

    private void showArrow(float y) {
        ensureArrow();
        Point s = screen();
        arrowLp.x = leftEdge ? 0 : s.x - arrowLp.width;
        arrowLp.y = Math.round(y - arrowLp.height / 2f);
        wm.updateViewLayout(arrow, arrowLp);
        arrow.begin(leftEdge, leftEdge || rightMode == 1, y - arrowLp.y);
        arrow.setVisibility(View.VISIBLE);
    }

    private void cancelArrow() {
        if (arrow != null) arrow.retract();
    }

    /**
     * The edge button: a low-opacity black circle with a white arrow that slides out
     * of the edge with the finger. Armed: a small spring pop and a white ring.
     * Fired: a fast red wipe fills the circle in the direction of travel, then it
     * carries on a little and fades. Everything runs on one frame clock with fixed
     * easing curves, so it is the same 60fps motion every time.
     */
    private static final class ArrowView extends View {
        private static final int RED = 0xFFFF1A12;
        private static final float WIPE_S = 0.11f;     // red fill
        private static final float EXIT_S = 0.16f;     // carry on + fade
        private static final float BACK_S = 0.17f;     // cancelled: slide home

        private final float dp;
        private final Paint body = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint ring = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint wipe = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint icon = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Path path = new Path();
        private final Path clip = new Path();
        private final android.animation.TimeAnimator clock = new android.animation.TimeAnimator();

        private boolean left = true;       // which edge
        private boolean pointLeft = true;  // arrow direction ("back" = left)
        private float tTravel, tProg, tCy; // targets from the finger
        private boolean tArmed;
        private float travel, prog, cy, armed, scale = 1f, scaleV;
        private int phase;                 // 0 idle, 1 drag, 2 cancel, 3 fired
        private float phaseT, startTravel, wipeK, fade = 1f, nudge;

        ArrowView(Context c, float dp) {
            super(c);
            this.dp = dp;
            body.setColor(0x73000000);                 // 45% black
            ring.setStyle(Paint.Style.STROKE);
            ring.setStrokeWidth(1.2f * dp);
            ring.setColor(0xFFFFFFFF);
            wipe.setColor(RED);
            icon.setColor(0xFFFFFFFF);
            icon.setStyle(Paint.Style.STROKE);
            icon.setStrokeCap(Paint.Cap.ROUND);
            icon.setStrokeJoin(Paint.Join.ROUND);
            setLayerType(LAYER_TYPE_HARDWARE, null);
            clock.setTimeListener(new android.animation.TimeAnimator.TimeListener() {
                @Override
                public void onTimeUpdate(android.animation.TimeAnimator a, long total, long dtMs) {
                    step(Math.min(34, Math.max(1, dtMs)) / 1000f);
                }
            });
        }

        private float radius() {
            return (15f + 7f * Math.min(1f, prog)) * dp;   // 30dp -> 44dp across
        }

        void begin(boolean leftEdge, boolean back, float y) {
            left = leftEdge;
            pointLeft = back;
            tTravel = travel = 0;
            tProg = prog = 0;
            tCy = cy = y;
            tArmed = false;
            armed = 0;
            scale = 1f;
            scaleV = 0;
            wipeK = 0;
            fade = 1f;
            nudge = 0;
            phase = 1;
            if (!clock.isStarted()) clock.start();
            invalidate();
        }

        void setDrag(float dx, float p, float rawY) {
            float max = 30 * dp;                                    // how far the circle comes out
            tTravel = max * (1f - (float) Math.exp(-dx / (max * 1.6f)));
            tProg = p;
            int[] loc = new int[2];
            getLocationOnScreen(loc);
            tCy = rawY - loc[1];
            boolean now = p >= 1f;
            if (now && !tArmed) scaleV += 3.2f;                     // the pop
            tArmed = now;
        }

        void retract() {
            phase = 2;
            phaseT = 0;
            startTravel = travel;
            tArmed = false;
        }

        void fling() {
            phase = 3;
            phaseT = 0;
            startTravel = travel;
            tArmed = true;
        }

        private static float ease(float cur, float target, float dt, float tau) {
            return cur + (target - cur) * (1f - (float) Math.exp(-dt / tau));
        }

        private static float outCubic(float t) {
            t = Math.max(0f, Math.min(1f, t));
            float u = 1f - t;
            return 1f - u * u * u;
        }

        private static float inOutCubic(float t) {
            t = Math.max(0f, Math.min(1f, t));
            return t < 0.5f ? 4f * t * t * t : 1f - (float) Math.pow(-2f * t + 2f, 3) / 2f;
        }

        private void step(float dt) {
            switch (phase) {
                case 1:
                    travel = ease(travel, tTravel, dt, 0.012f);
                    prog = ease(prog, tProg, dt, 0.014f);
                    break;
                case 2: {
                    phaseT += dt;
                    float k = inOutCubic(phaseT / BACK_S);
                    travel = startTravel * (1f - k);
                    prog = prog * (1f - k * 0.5f);
                    fade = 1f - k;
                    if (phaseT >= BACK_S) finish();
                    break;
                }
                case 3: {
                    phaseT += dt;
                    wipeK = outCubic(phaseT / WIPE_S);
                    float e = (phaseT - WIPE_S * 0.6f) / EXIT_S;
                    if (e > 0f) {
                        float k = outCubic(e);
                        travel = startTravel + 26 * dp * k;
                        nudge = 5 * dp * k;
                        fade = 1f - inOutCubic(e);
                    }
                    if (phaseT >= WIPE_S * 0.6f + EXIT_S) finish();
                    break;
                }
                default:
                    return;
            }
            cy = ease(cy, tCy, dt, 0.014f);
            armed = ease(armed, tArmed ? 1f : 0f, dt, 0.06f);
            // damped spring for the pop (rests 8% larger while armed)
            float target = 1f + 0.08f * (tArmed ? 1f : 0f);
            float k = 700f;
            float acc = k * (target - scale) - 2f * 0.5f * (float) Math.sqrt(k) * scaleV;
            scaleV += acc * dt;
            scale += scaleV * dt;
            invalidate();
        }

        private void finish() {
            phase = 0;
            clock.end();
            setVisibility(INVISIBLE);
        }

        @Override
        protected void onDraw(Canvas c) {
            if (phase == 0) return;
            float w = getWidth();
            float r = radius() * scale;
            float p = Math.min(1f, prog);
            // centre starts one radius behind the edge and slides out with travel
            // tn 0: hidden behind the edge, 1: whole circle out, 10dp clear of the edge
            float r0 = radius();
            float tn = travel / (30 * dp);
            float out = -r0 + (2f * r0 + 10 * dp) * tn;
            float cx = left ? out : w - out;
            float a = Math.max(0f, Math.min(1f, fade)) * Math.min(1f, 0.25f + travel / (12 * dp));

            body.setAlpha(Math.round(0x73 * a));
            c.drawCircle(cx, cy, r, body);

            // red wipe, clipped to the circle, sweeping in the direction of travel
            if (wipeK > 0.001f) {
                clip.reset();
                clip.addCircle(cx, cy, r, Path.Direction.CW);
                c.save();
                c.clipPath(clip);
                float x0 = cx - r, x1 = cx + r;
                wipe.setAlpha(Math.round(255 * a));
                if (left) c.drawRect(x0, cy - r, x0 + 2 * r * wipeK, cy + r, wipe);
                else c.drawRect(x1 - 2 * r * wipeK, cy - r, x1, cy + r, wipe);
                c.restore();
            }

            ring.setAlpha(Math.round(255 * a * (0.10f + 0.45f * armed)));
            c.drawCircle(cx, cy, r - ring.getStrokeWidth() / 2f, ring);

            // arrow: shaft + head, opening with the drag, nudged when fired
            float s = (6.5f + 2f * p) * dp * scale;          // half length
            float dir = pointLeft ? -1f : 1f;
            float ax = cx + dir * nudge;
            float head = s * (0.45f + 0.25f * p);
            path.reset();
            path.moveTo(ax - dir * s, cy);
            path.lineTo(ax + dir * s, cy);
            path.moveTo(ax + dir * s - dir * head, cy - head);
            path.lineTo(ax + dir * s, cy);
            path.lineTo(ax + dir * s - dir * head, cy + head);
            icon.setStrokeWidth((2.1f + 0.4f * armed) * dp);
            icon.setAlpha(Math.round(255 * a * Math.min(1f, 0.2f + p * 1.2f)));
            c.drawPath(path, icon);
        }
    }
}
