package com.astra.quickcontroller;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Canvas;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.PixelFormat;
import android.graphics.Point;
import android.graphics.RadialGradient;
import android.graphics.RectF;
import android.graphics.Shader;
import android.media.AudioManager;
import android.media.audiofx.Visualizer;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.SystemClock;
import android.provider.Settings;
import android.util.Log;
import android.view.Choreographer;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewConfiguration;
import android.view.WindowManager;

import java.util.ArrayList;
import java.util.List;

/**
 * The always-on floating ball and its menu.
 *
 * Two overlay windows: the menu (full screen, only touchable while open) is added
 * first, the ball second, so the ball always sits on top and morphs into the
 * close button. Every motion runs on the Choreographer with real springs, so it
 * is vsync-paced (60fps on the unit) and never jumps.
 */
public class BallService extends Service implements SharedPreferences.OnSharedPreferenceChangeListener {

    private static final String TAG = "AstraQC";
    private static final int RED = 0xFFFF1A12;
    private static final int RED_HOT = 0xFFFF3A1E;

    static void start(Context ctx) {
        try {
            ctx.startForegroundService(new Intent(ctx, BallService.class));
        } catch (Throwable t) {
            Log.w(TAG, "start: " + t);
        }
    }

    private final Handler mMain = new Handler(Looper.getMainLooper());
    private WindowManager mWm;
    private SharedPreferences mPrefs;
    private float mDp;
    private int mScreenW, mScreenH, mTop, mBottom;

    private BallView mBall;
    private MenuView mMenu;
    private WindowManager.LayoutParams mBallLp, mMenuLp;
    private boolean mAdded;

    // music
    private Visualizer mVis;
    private volatile float mLevelIn;      // 0..1, from the visualizer thread
    private volatile long mLevelAt;

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @Override
    public void onCreate() {
        super.onCreate();
        foreground();
        mWm = (WindowManager) getSystemService(WINDOW_SERVICE);
        mPrefs = Qc.prefs(this);
        mPrefs.registerOnSharedPreferenceChangeListener(this);
        mDp = getResources().getDisplayMetrics().density;
        measureScreen();
        apply();
        mMain.post(mPoll);
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        return START_STICKY;
    }

    @Override
    public void onDestroy() {
        mMain.removeCallbacksAndMessages(null);
        mPrefs.unregisterOnSharedPreferenceChangeListener(this);
        stopVis();
        removeWindows();
        super.onDestroy();
    }

    private void foreground() {
        NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        NotificationChannel ch = new NotificationChannel("qc", "QuickController", NotificationManager.IMPORTANCE_MIN);
        ch.setShowBadge(false);
        nm.createNotificationChannel(ch);
        Notification n = new Notification.Builder(this, "qc")
                .setSmallIcon(android.R.drawable.presence_online)
                .setContentTitle("Astra QuickController")
                .setOngoing(true)
                .build();
        startForeground(7, n);
    }

    private void measureScreen() {
        Point p = new Point();
        mWm.getDefaultDisplay().getRealSize(p);
        mScreenW = p.x;
        mScreenH = p.y;
        mTop = dimen("status_bar_height", 65) + Math.round(8 * mDp);
        mBottom = mScreenH - dimen("navigation_bar_height", 54) - Math.round(8 * mDp);
    }

    private int dimen(String name, int def) {
        int id = getResources().getIdentifier(name, "dimen", "android");
        return id != 0 ? getResources().getDimensionPixelSize(id) : def;
    }

    @Override
    public void onSharedPreferenceChanged(SharedPreferences sp, String key) {
        // our own position save after a drag: the ball is already springing there
        if ((Qc.K_SIDE.equals(key) || Qc.K_Y.equals(key)) && mBall != null) {
            float[] c = new float[2];
            savedCenter(c);
            if (Math.abs(c[0] - mBall.mX.target) < 2f && Math.abs(c[1] - mBall.mY.target) < 2f) return;
            mBall.mX.target = c[0];          // reset from the settings: spring there
            mBall.mY.target = c[1];
            mBall.wake();
            return;
        }
        apply();
    }

    /** (Re)build the windows from the settings. */
    private void apply() {
        boolean on = mPrefs.getBoolean(Qc.K_ON, true);
        if (!on) {
            removeWindows();
            return;
        }
        if (!Settings.canDrawOverlays(this)) {
            Log.w(TAG, "no overlay right yet; open the app or run Herstel");
            mMain.postDelayed(new Runnable() {
                @Override
                public void run() {
                    apply();
                }
            }, 5000);
            return;
        }
        if (!mAdded) addWindows();
        mBall.reconfigure();
        mMenu.setActions(Qc.actions(this));
    }

    private void addWindows() {
        mMenu = new MenuView(this);
        mMenuLp = new WindowManager.LayoutParams(
                WindowManager.LayoutParams.MATCH_PARENT, WindowManager.LayoutParams.MATCH_PARENT,
                WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
                WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE
                        | WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE
                        | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN
                        | WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS,
                PixelFormat.TRANSLUCENT);
        mMenuLp.gravity = Gravity.TOP | Gravity.LEFT;
        mMenuLp.setTitle("AstraQC-menu");
        mMenu.setVisibility(View.GONE);
        mWm.addView(mMenu, mMenuLp);

        mBall = new BallView(this);
        mBallLp = new WindowManager.LayoutParams(10, 10,
                WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
                WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE
                        | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN
                        | WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS,
                PixelFormat.TRANSLUCENT);
        mBallLp.gravity = Gravity.TOP | Gravity.LEFT;
        mBallLp.setTitle("AstraQC-ball");
        mWm.addView(mBall, mBallLp);
        mAdded = true;
    }

    private void removeWindows() {
        if (!mAdded) return;
        try {
            mWm.removeViewImmediate(mBall);
        } catch (Throwable ignored) {
        }
        try {
            mWm.removeViewImmediate(mMenu);
        } catch (Throwable ignored) {
        }
        mAdded = false;
    }

    /* =============================================== poll: music + always-on */

    private int mPollN;
    private final Runnable mPoll = new Runnable() {
        @Override
        public void run() {
            try {
                AudioManager am = (AudioManager) getSystemService(AUDIO_SERVICE);
                boolean want = mAdded && mPrefs.getBoolean(Qc.K_MUSIC, true) && am.isMusicActive();
                if (want && mVis == null) startVis();
                else if (!want && mVis != null) stopVis();
                if (mPollN++ % 15 == 0) keepAccessibility();
            } catch (Throwable t) {
                Log.w(TAG, "poll: " + t);
            }
            mMain.postDelayed(this, 1000);
        }
    };

    /** Android drops accessibility services on any app install: put ours back. */
    private void keepAccessibility() {
        if (checkSelfPermission("android.permission.WRITE_SECURE_SETTINGS") != PackageManager.PERMISSION_GRANTED) return;
        String svc = getPackageName() + "/" + QcAccessibility.class.getName();
        String cur = Settings.Secure.getString(getContentResolver(), Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES);
        if (cur != null && cur.contains(svc)) return;
        String nv = cur == null || cur.isEmpty() || cur.equals("null") ? svc : cur + ":" + svc;
        Settings.Secure.putString(getContentResolver(), Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES, nv);
        Settings.Secure.putInt(getContentResolver(), Settings.Secure.ACCESSIBILITY_ENABLED, 1);
        Log.i(TAG, "accessibility service put back");
    }

    private void startVis() {
        if (checkSelfPermission("android.permission.RECORD_AUDIO") != PackageManager.PERMISSION_GRANTED) return;
        try {
            Visualizer v = new Visualizer(0);
            v.setEnabled(false);
            v.setCaptureSize(256);
            v.setDataCaptureListener(new Visualizer.OnDataCaptureListener() {
                @Override
                public void onWaveFormDataCapture(Visualizer vis, byte[] w, int rate) {
                    double sum = 0;
                    for (byte b : w) {
                        int s = (b & 0xFF) - 128;
                        sum += s * s;
                    }
                    float rms = (float) Math.sqrt(sum / Math.max(1, w.length)) / 128f;
                    mLevelIn = Math.min(1f, rms * 2.6f);
                    mLevelAt = SystemClock.uptimeMillis();
                }

                @Override
                public void onFftDataCapture(Visualizer vis, byte[] fft, int rate) {
                }
            }, Visualizer.getMaxCaptureRate(), true, false);
            v.setEnabled(true);
            mVis = v;
            if (mBall != null) mBall.wake();
        } catch (Throwable t) {
            Log.w(TAG, "visualizer: " + t);
        }
    }

    private void stopVis() {
        Visualizer v = mVis;
        mVis = null;
        mLevelIn = 0f;
        if (v == null) return;
        // capture thread first, then disable, then release (Android 10 crashes otherwise)
        try {
            v.setDataCaptureListener(null, 0, false, false);
        } catch (Throwable ignored) {
        }
        try {
            if (v.getEnabled()) v.setEnabled(false);
        } catch (Throwable ignored) {
        }
        try {
            v.release();
        } catch (Throwable ignored) {
        }
    }

    float level() {
        if (SystemClock.uptimeMillis() - mLevelAt > 300) return 0f;
        return mLevelIn;
    }

    /* ====================================================== geometry helpers */

    int ballPx() {
        return Math.round(mPrefs.getInt(Qc.K_SIZE, 46) * mDp);
    }

    /** Ball centre for the saved side / height. */
    void savedCenter(float[] out) {
        int d = ballPx();
        int side = mPrefs.getInt(Qc.K_SIDE, 1);
        float yf = mPrefs.getFloat(Qc.K_Y, 0.5f);
        float margin = 6 * mDp + d / 2f;
        out[0] = side == 0 ? margin : mScreenW - margin;
        out[1] = mTop + d / 2f + (mBottom - mTop - d) * yf;
    }

    void saveCenter(float cx, float cy) {
        int d = ballPx();
        float yf = (cy - mTop - d / 2f) / Math.max(1f, mBottom - mTop - d);
        mPrefs.edit()
                .putInt(Qc.K_SIDE, cx < mScreenW / 2f ? 0 : 1)
                .putFloat(Qc.K_Y, Math.max(0f, Math.min(1f, yf)))
                .apply();
    }

    float clampY(float cy) {
        float h = ballPx() / 2f;
        return Math.max(mTop + h, Math.min(mBottom - h, cy));
    }

    float snapX(float cx) {
        float margin = 6 * mDp + ballPx() / 2f;
        return cx < mScreenW / 2f ? margin : mScreenW - margin;
    }

    void moveBallWindow(float cx, float cy) {
        if (!mAdded) return;
        int pad = mBall.pad();
        int size = ballPx() + 2 * pad;
        mBallLp.width = size;
        mBallLp.height = size;
        mBallLp.x = Math.round(cx - size / 2f);
        mBallLp.y = Math.round(cy - size / 2f);
        try {
            mWm.updateViewLayout(mBall, mBallLp);
        } catch (Throwable ignored) {
        }
    }

    void setMenuTouchable(boolean on) {
        int f = mMenuLp.flags;
        if (on) mMenuLp.flags &= ~WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE;
        else mMenuLp.flags |= WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE;
        if (f != mMenuLp.flags) {
            try {
                mWm.updateViewLayout(mMenu, mMenuLp);
            } catch (Throwable ignored) {
            }
        }
    }

    /* ================================================================ springs */

    /** A 1-D spring: stiffness k, damping ratio z (z<1 overshoots). */
    static final class Spring {
        float x, v, target;
        final float k, z;

        Spring(float k, float z) {
            this.k = k;
            this.z = z;
        }

        void step(float dt) {
            float c = 2f * z * (float) Math.sqrt(k);
            v += ((target - x) * k - v * c) * dt;
            x += v * dt;
        }

        boolean resting() {
            return Math.abs(target - x) < 0.002f && Math.abs(v) < 0.02f;
        }

        void snap() {
            x = target;
            v = 0f;
        }
    }

    static int blend(int a, int b, float t) {
        int ar = (a >> 16) & 0xFF, ag = (a >> 8) & 0xFF, ab = a & 0xFF;
        int br = (b >> 16) & 0xFF, bg = (b >> 8) & 0xFF, bb = b & 0xFF;
        return 0xFF000000 | (Math.round(ar + (br - ar) * t) << 16)
                | (Math.round(ag + (bg - ag) * t) << 8) | Math.round(ab + (bb - ab) * t);
    }

    static float clamp01(float v) {
        return v < 0f ? 0f : (v > 1f ? 1f : v);
    }

    /* ================================================================== ball */

    final class BallView extends View implements Choreographer.FrameCallback {
        private final Paint mBody = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint mRim = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint mComet = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint mSeg = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint mDot = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint mHalo = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint mRing = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint mIconS = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint mIconF = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF mArcBox = new RectF();
        private final android.graphics.Matrix mM = new android.graphics.Matrix();
        private android.graphics.SweepGradient mCometShader;
        private int mBuiltFor = -1;

        final Spring mX = new Spring(260f, 0.78f), mY = new Spring(260f, 0.78f);
        final Spring mPress = new Spring(520f, 0.6f);
        final Spring mOpen = new Spring(300f, 0.85f);    // 0 ball, 1 close button
        final Spring mAlpha = new Spring(60f, 1f);
        private boolean mDragging, mDown, mFraming, mWasOpen, mOdd;
        // idle: the frame loop stops (the comet stands still) and a slow poll watches for
        // sound; drawing 30 frames a second forever cost ~20 % CPU and GPU time the bar needs
        private long mIdleSince;
        private boolean mSleeping;
        private final Runnable mIdlePoll = new Runnable() {
            @Override
            public void run() {
                if (!mSleeping) return;
                boolean menuOpen = mMenu != null && mMenu.isOpen();
                if (level() > 0.02f || menuOpen || mDown || mDragging) {
                    wake();
                } else {
                    mMain.postDelayed(this, 250);
                }
            }
        };
        private float mDownX, mDownY, mGrabDx, mGrabDy;
        long mLastTouch;
        private long mLast, mHotUntil;
        private float mT, mLevel, mLevelSlow, mKick, mRipple = 1f, mRippleA, mHot, mAngle;
        private final float[] mSegV = new float[12];
        private final int mSlop;

        BallView(Context c) {
            super(c);
            mSlop = ViewConfiguration.get(c).getScaledTouchSlop();
            mBody.setColor(0xFF0A0A0E);
            mRim.setStyle(Paint.Style.STROKE);
            mRim.setColor(RED);
            mComet.setStyle(Paint.Style.STROKE);
            mComet.setStrokeCap(Paint.Cap.ROUND);
            mSeg.setStyle(Paint.Style.STROKE);
            mSeg.setStrokeCap(Paint.Cap.ROUND);
            mSeg.setColor(RED);
            mDot.setColor(RED);
            mRing.setStyle(Paint.Style.STROKE);
            mRing.setColor(RED);
            mIconS.setStyle(Paint.Style.STROKE);
            mIconS.setStrokeCap(Paint.Cap.ROUND);
            mIconS.setStrokeJoin(Paint.Join.ROUND);
            mIconS.setColor(RED);
            mIconF.setColor(RED);
            mAlpha.x = mAlpha.target = 1f;
            mLastTouch = SystemClock.uptimeMillis();
        }

        int pad() {
            return Math.round(ballPx() * 0.5f);
        }

        void reconfigure() {
            float[] c = new float[2];
            savedCenter(c);
            mX.x = mX.target = c[0];
            mY.x = mY.target = c[1];
            moveBallWindow(c[0], c[1]);
            mBuiltFor = -1;
            wake();
        }

        private void build(int d) {
            if (mBuiltFor == d) return;
            mBuiltFor = d;
            float r = d / 2f;
            mHalo.setShader(new RadialGradient(0, 0, r * 1.95f,
                    new int[]{0xFFFF1A12, 0x88FF1A12, 0x28FF1A12, 0x00FF1A12}, new float[]{0.42f, 0.60f, 0.80f, 1f},
                    Shader.TileMode.CLAMP));
            // a comet: transparent tail running into a hot visualizer-red head
            mCometShader = new android.graphics.SweepGradient(0, 0,
                    new int[]{0x00FF1A12, 0x00FF1A12, 0x77FF1A12, RED, 0xFFFF5A3C, 0x00FF1A12},
                    new float[]{0f, 0.55f, 0.82f, 0.965f, 0.985f, 1f});
            mComet.setShader(mCometShader);
            // the body: OLED black with a deep red core, so the ball reads as a lit LED lens
            mBody.setShader(new RadialGradient(0, -r * 0.25f, r * 1.1f,
                    new int[]{0xFF2A0604, 0xFF0C0202, 0xFF000000}, new float[]{0f, 0.6f, 1f},
                    Shader.TileMode.CLAMP));
            mRim.setStrokeWidth(Math.max(1.5f, mDp * 1.6f));
            mComet.setStrokeWidth(Math.max(2f, mDp * 2.4f));
            mSeg.setStrokeWidth(Math.max(1.5f, mDp * 2.0f));
        }

        void wake() {
            mIdleSince = 0L;
            if (mSleeping) {
                mSleeping = false;
                mMain.removeCallbacks(mIdlePoll);
            }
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
            mT += dt;
            float in = level();
            mLevel += (in - mLevel) * (1f - (float) Math.exp(-(in > mLevel ? 30f : 9f) * dt));
            float prevSlow = mLevelSlow;
            mLevelSlow += (mLevel - mLevelSlow) * (1f - (float) Math.exp(-2.5f * dt));
            if (mLevel > prevSlow * 1.35f + 0.08f && mKick < 0.3f) {
                mKick = 1f;
                mRipple = 0f;
                mRippleA = clamp01(0.3f + mLevel);
            }
            mKick *= (float) Math.exp(-7f * dt);
            if (mRipple < 1f) mRipple = Math.min(1f, mRipple + dt / 0.55f);
            // LED segments: each follows the level with its own flicker
            for (int i = 0; i < mSegV.length; i++) {
                float n = 0.55f + 0.45f * (float) Math.sin(mT * (5.1f + i * 0.73f) + i * 2.1f);
                float t = clamp01(mLevel * 1.5f * n + 0.5f * mKick * ((i & 1) == 0 ? 1f : 0.6f));
                mSegV[i] += (t - mSegV[i]) * (1f - (float) Math.exp(-(t > mSegV[i] ? 28f : 7f) * dt));
            }

            long now = SystemClock.uptimeMillis();
            boolean menuOpen = mMenu != null && mMenu.isOpen();
            if (mWasOpen && !menuOpen) mHotUntil = now + 2500;     // after closing: red a while longer
            mWasOpen = menuOpen;
            float hotT = mDown || menuOpen || now < mHotUntil ? 1f : 0f;
            mHot += (hotT - mHot) * (1f - (float) Math.exp(-(hotT > mHot ? 20f : 2.6f) * dt));

            float idleA = mPrefs.getInt(Qc.K_IDLE_ALPHA, 85) / 100f;
            mAlpha.target = mHot > 0.05f || mLevel > 0.05f || now - mLastTouch < 3500 ? 1f : idleA;
            mOpen.target = menuOpen ? 1f : 0f;
            mPress.target = mDown ? 1f : 0f;
            mPress.step(dt);
            mOpen.step(dt);
            mAlpha.step(dt);
            mAngle = (mAngle + (60f + 320f * mLevel + 260f * mKick + 120f * mHot) * dt) % 360f;
            if (!mDragging) {
                mX.step(dt);
                mY.step(dt);
                moveBallWindow(mX.x, mY.x);
            }
            setAlpha(clamp01(mAlpha.x));
            boolean busy = !mX.resting() || !mY.resting() || !mPress.resting() || !mOpen.resting()
                    || !mAlpha.resting() || mDragging || mLevel > 0.01f || mRipple < 1f || mHot > 0.01f;
            // the idle comet is slow: every other vsync is enough, the rest runs at 60
            mOdd = !mOdd;
            if (busy || mOdd) invalidate();
            boolean calm = !busy && now - mLastTouch > 4000 && now >= mHotUntil;
            if (!calm) {
                mIdleSince = 0L;
            } else if (mIdleSince == 0L) {
                mIdleSince = now;
            } else if (now - mIdleSince > 1500) {
                // quiet for a while: stop drawing until something happens
                mSleeping = true;
                mMain.postDelayed(mIdlePoll, 250);
                return;
            }
            mFraming = true;
            Choreographer.getInstance().postFrameCallback(this);
        }

        @Override
        protected void onDraw(Canvas c) {
            int d = ballPx();
            build(d);
            float r = d / 2f;
            float hot = clamp01(mHot);
            float music = clamp01(mLevel * 1.4f);
            float o = clamp01(mOpen.x);
            float breath = 0.5f + 0.5f * (float) Math.sin(mT * 1.5f);
            float sc = 1f - 0.08f * mPress.x + 0.05f * mKick;
            c.save();
            c.translate(getWidth() / 2f, getHeight() / 2f);

            // red light around it: on touch, with the music, a breath when idle
            float ha = clamp01(0.30f + 0.12f * breath + 0.45f * hot + 0.4f * music + 0.35f * mKick);
            if (ha > 0.01f) {
                mHalo.setAlpha(Math.round(255 * ha));
                c.drawCircle(0, 0, r * 1.9f, mHalo);
            }
            if (mRipple < 1f) {
                mRing.setStrokeWidth(mDp * (2f - 1.4f * mRipple));
                mRing.setAlpha(Math.round(255 * mRippleA * (1f - mRipple)));
                c.drawCircle(0, 0, r * (1.02f + 0.6f * mRipple), mRing);
            }
            c.scale(sc, sc);

            // the body: pure ultra-dark Google-style elevated disc, no hard outline stroke
            mBody.setAlpha(255);
            c.drawCircle(0, 0, r, mBody);
            // a thin LED rim, always lit, brighter on touch and with the music
            mRim.setAlpha(Math.round(255 * clamp01(0.75f + 0.25f * hot + 0.25f * music)));
            c.drawCircle(0, 0, r - mRim.getStrokeWidth() / 2f, mRim);

            // idle visualizer: a comet running round inside the rim ...
            float ir = r * 0.78f;
            mArcBox.set(-ir, -ir, ir, ir);
            float cometA = clamp01((0.85f + 0.15f * hot) * (1f - 0.7f * music)) * (1f - o);
            if (cometA > 0.01f) {
                mM.setRotate(mAngle);
                mCometShader.setLocalMatrix(mM);
                mComet.setAlpha(Math.round(255 * cometA));
                c.drawCircle(0, 0, ir, mComet);
            }
            // ... that turns into 12 LED segments when music plays
            if (music > 0.02f) {
                float sweep = 360f / mSegV.length;
                for (int i = 0; i < mSegV.length; i++) {
                    float v = mSegV[i];
                    if (v < 0.03f) continue;
                    mSeg.setColor(v > 0.8f ? RED_HOT : RED);
                    mSeg.setAlpha(Math.round(255 * clamp01(music * (0.25f + 0.75f * v)) * (1f - o)));
                    c.drawArc(mArcBox, -90f + i * sweep + sweep * 0.18f, sweep * 0.64f, false, mSeg);
                }
            }

            // the glyph: four red dots that turn into the close cross as the menu opens
            float dotA = 1f - o;
            if (dotA > 0.01f) {
                float g = r * (0.24f + 0.04f * music);
                float dr = r * (0.075f + 0.03f * music + 0.025f * mKick + 0.015f * hot);
                mDot.setAlpha(Math.round(255 * dotA));
                c.save();
                c.rotate(45f * o + 45f);
                c.drawCircle(0, -g, dr, mDot);
                c.drawCircle(0, g, dr, mDot);
                c.drawCircle(-g, 0, dr, mDot);
                c.drawCircle(g, 0, dr, mDot);
                c.restore();
            }
            if (o > 0.01f) {
                c.save();
                c.rotate(-90f * (1f - o));
                mIconS.setAlpha(Math.round(255 * o));
                Icons.draw(c, "CLOSE", 0, 0, r * 1.05f, mIconS, mIconF);
                c.restore();
            }
            c.restore();
        }

        @Override
        public boolean onTouchEvent(MotionEvent e) {
            mLastTouch = SystemClock.uptimeMillis();
            switch (e.getActionMasked()) {
                case MotionEvent.ACTION_DOWN:
                    mDown = true;
                    mHotUntil = SystemClock.uptimeMillis() + 2500;
                    mDragging = false;
                    mDownX = e.getRawX();
                    mDownY = e.getRawY();
                    mGrabDx = mX.x - mDownX;
                    mGrabDy = mY.x - mDownY;
                    wake();
                    return true;
                case MotionEvent.ACTION_MOVE: {
                    boolean locked = mPrefs.getBoolean(Qc.K_LOCK, false);
                    float dx = e.getRawX() - mDownX, dy = e.getRawY() - mDownY;
                    if (!mDragging && !locked && !mMenu.isOpen() && dx * dx + dy * dy > mSlop * mSlop * 1.5f) {
                        mDragging = true;
                    }
                    if (mDragging) {
                        mX.x = e.getRawX() + mGrabDx;
                        mY.x = clampY(e.getRawY() + mGrabDy);
                        mX.v = mY.v = 0f;
                        moveBallWindow(mX.x, mY.x);
                    }
                    return true;
                }
                case MotionEvent.ACTION_UP:
                case MotionEvent.ACTION_CANCEL:
                    mDown = false;
                    if (mDragging) {
                        mDragging = false;
                        mX.target = snapX(mX.x);
                        mY.target = clampY(mY.x);
                        saveCenter(mX.target, mY.target);
                    } else if (e.getActionMasked() == MotionEvent.ACTION_UP) {
                        if (mMenu.isOpen()) mMenu.close();
                        else mMenu.open(mX.target, mY.target);
                    }
                    wake();
                    return true;
                default:
                    return true;
            }
        }
    }

    /* ================================================================== menu */

    final class MenuView extends View implements Choreographer.FrameCallback, Actions.Listener {
        private final List<String> mActions = new ArrayList<>();
        private final List<Spring> mItem = new ArrayList<>();
        private float[] mTx = new float[0], mTy = new float[0];
        private final Paint mScrim = new Paint();
        private final Paint mDisc = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint mRimP = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint mShadow = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint mIconS = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint mIconF = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint mPill = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint mFill = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint mText = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF mRect = new RectF();
        private final Spring mScrimS = new Spring(200f, 1f);
        private final Spring mLevelS = new Spring(300f, 0.9f);
        private boolean mOpen, mFraming;
        private long mLast, mOpenedAt;
        private float mBx, mBy, mItemD;
        private int mPressed = -1;
        private final Spring mPressS = new Spring(600f, 0.6f);
        private String mLevelText = "";
        private float mLevelVal;
        private long mLevelUntil;
        private final Runnable mRepeat = new Runnable() {
            @Override
            public void run() {
                if (mPressed >= 0 && mOpen && Qc.repeats(mActions.get(mPressed))) {
                    fire(mPressed);
                    mMain.postDelayed(this, 160);
                }
            }
        };

        MenuView(Context c) {
            super(c);
            mScrim.setColor(0xFF000000);
            mDisc.setColor(0xFF0B0B0F);
            mRimP.setStyle(Paint.Style.STROKE);
            mRimP.setColor(RED);
            mIconS.setStyle(Paint.Style.STROKE);
            mIconS.setStrokeCap(Paint.Cap.ROUND);
            mIconS.setStrokeJoin(Paint.Join.ROUND);
            mIconS.setColor(RED);
            mIconF.setColor(RED);
            mPill.setColor(0xFF000000);
            mFill.setColor(RED);
            mText.setColor(0xFFFFFFFF);
            mText.setTextAlign(Paint.Align.CENTER);
            try {
                int fid = c.getResources().getIdentifier("google_sans_medium", "font", c.getPackageName());
                if (fid != 0) mText.setTypeface(c.getResources().getFont(fid));
            } catch (Throwable ignored) {}
        }

        boolean isOpen() {
            return mOpen;
        }

        void setActions(List<String> a) {
            mActions.clear();
            mActions.addAll(a);
            mItem.clear();
            for (int i = 0; i < a.size(); i++) mItem.add(new Spring(330f, 0.62f));
            mTx = new float[a.size()];
            mTy = new float[a.size()];
        }

        void open(float bx, float by) {
            if (mActions.isEmpty()) return;
            int[] loc = new int[2];
            setVisibility(VISIBLE);
            getLocationOnScreen(loc);
            mBx = bx - loc[0];
            mBy = by - loc[1];
            layoutArc(loc);
            mOpen = true;
            mOpenedAt = SystemClock.uptimeMillis();
            for (Spring s : mItem) {
                s.target = 0f;
                s.snap();
            }
            mScrimS.target = 1f;
            setMenuTouchable(true);
            wake();
            mBall.wake();
        }

        void close() {
            if (!mOpen) return;
            mOpen = false;
            mPressed = -1;
            mMain.removeCallbacks(mRepeat);
            mScrimS.target = 0f;
            for (Spring s : mItem) s.target = 0f;
            setMenuTouchable(false);
            wake();
            mBall.wake();
        }

        /** Items on an arc around the ball, facing the middle of the screen. */
        private void layoutArc(int[] loc) {
            int n = mActions.size();
            int d = ballPx();
            mItemD = Math.max(48 * mDp, d * 1.05f);
            boolean right = mBx + loc[0] > mScreenW / 2f;
            double base = right ? Math.PI : 0;
            double spread = Math.min(Math.toRadians(176), Math.toRadians(34) * Math.max(1, n - 1));
            double step = n > 1 ? spread / (n - 1) : 0;
            float rad = d * 1.9f;
            if (n > 1) rad = Math.max(rad, (float) (mItemD * 1.18f / (2 * Math.sin(step / 2))));
            float cy = mBy;
            // keep the whole arc on screen: move its centre, not the ball
            float half = n > 1 ? (float) (rad * Math.sin(Math.min(Math.PI / 2, spread / 2))) : 0f;
            float minY = (mTop - loc[1]) + half + mItemD / 2f;
            float maxY = (mBottom - loc[1]) - half - mItemD / 2f;
            if (minY < maxY) cy = Math.max(minY, Math.min(maxY, cy));
            for (int i = 0; i < n; i++) {
                double a = n > 1 ? -spread / 2 + step * i : 0;
                // screen y grows downwards; item 0 is the top one on either side
                double ang = right ? base + a : base - a;
                mTx[i] = mBx + (float) Math.cos(ang) * rad;
                mTy[i] = cy - (float) Math.sin(ang) * rad;
            }
        }

        void wake() {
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
            long since = SystemClock.uptimeMillis() - mOpenedAt;
            boolean resting = true;
            for (int i = 0; i < mItem.size(); i++) {
                Spring s = mItem.get(i);
                // staggered: item i starts 22ms after the one before (reverse order when closing)
                if (mOpen) s.target = since >= i * 22L ? 1f : 0f;
                s.step(dt);
                if (!s.resting()) resting = false;
            }
            mScrimS.step(dt);
            mPressS.target = mPressed >= 0 ? 1f : 0f;
            mPressS.step(dt);
            mLevelS.target = SystemClock.uptimeMillis() < mLevelUntil ? 1f : 0f;
            mLevelS.step(dt);
            if (!mScrimS.resting() || !mPressS.resting() || !mLevelS.resting()) resting = false;
            invalidate();
            if (!resting || (mOpen && since < 22L * mItem.size() + 50)) {
                mFraming = true;
                Choreographer.getInstance().postFrameCallback(this);
            } else if (!mOpen) {
                setVisibility(GONE);
            } else if (mLevelS.x > 0.001f || mLevelUntil > SystemClock.uptimeMillis()) {
                mMain.postDelayed(new Runnable() {
                    @Override
                    public void run() {
                        wake();
                    }
                }, 100);
            }
        }

        @Override
        protected void onDraw(Canvas c) {
            float sa = clamp01(mScrimS.x);
            if (sa > 0.003f) {
                mScrim.setAlpha(Math.round(255 * 0.3f * sa));
                c.drawRect(0, 0, getWidth(), getHeight(), mScrim);
            }
            float r = mItemD / 2f;
            for (int i = 0; i < mActions.size(); i++) {
                float p = mItem.get(i).x;
                if (p <= 0.002f) continue;
                float x = mBx + (mTx[i] - mBx) * p;
                float y = mBy + (mTy[i] - mBy) * p;
                float sc = 0.35f + 0.65f * p;
                if (i == mPressed) sc *= 1f - 0.1f * mPressS.x;
                float a = clamp01(p * 1.4f);
                c.save();
                c.translate(x, y);
                c.scale(sc, sc);
                if (mShadow.getShader() == null || mShadowFor != r) {
                    mShadowFor = r;
                    mShadow.setShader(new RadialGradient(0, 0, r * 1.4f,
                            new int[]{0x70000000, 0x28000000, 0x00000000}, new float[]{0.62f, 0.8f, 1f},
                            Shader.TileMode.CLAMP));
                }
                mShadow.setAlpha(Math.round(255 * a));
                c.drawCircle(0, r * 0.08f, r * 1.4f, mShadow);
                boolean pr = i == mPressed;
                float pk = pr ? clamp01(mPressS.x) : 0f;
                // red LED glow behind each button
                if (mGlowFor != r) {
                    mGlowFor = r;
                    mGlow.setShader(new RadialGradient(0, 0, r * 1.5f,
                            new int[]{0x66FF1A12, 0x22FF1A12, 0x00FF1A12}, new float[]{0.6f, 0.8f, 1f},
                            Shader.TileMode.CLAMP));
                }
                mGlow.setAlpha(Math.round(255 * a * (0.7f + 0.3f * pk)));
                c.drawCircle(0, 0, r * 1.5f, mGlow);
                mDisc.setColor(pk > 0.02f ? blend(0xFF000000, RED, pk) : 0xFF000000);
                mDisc.setAlpha(Math.round(255 * a));
                c.drawCircle(0, 0, r, mDisc);
                mRimP.setStrokeWidth(Math.max(1.5f, mDp * 1.6f));
                mRimP.setAlpha(Math.round(255 * a));
                c.drawCircle(0, 0, r - mRimP.getStrokeWidth() / 2f, mRimP);
                int ic = pk > 0.5f ? 0xFFFFFFFF : RED;
                mIconS.setColor(ic);
                mIconF.setColor(ic);
                mIconS.setAlpha(Math.round(255 * a));
                mIconF.setAlpha(Math.round(255 * a));
                Icons.draw(c, mActions.get(i), 0, 0, r * 0.95f, mIconS, mIconF);
                c.restore();
            }
            // level pill (volume / brightness)
            float la = clamp01(mLevelS.x);
            if (la > 0.01f && mActions.size() > 0) {
                float w = 190 * mDp, h = 40 * mDp;
                float ax = 0, ay = 0;
                for (int i = 0; i < mActions.size(); i++) {
                    ax += mTx[i];
                    ay += mTy[i];
                }
                ax /= mActions.size();
                ay /= mActions.size();
                float px = mBx + (ax - mBx) * 2.1f;
                px = Math.max(w / 2f + 12 * mDp, Math.min(getWidth() - w / 2f - 12 * mDp, px));
                float py = ay;
                c.save();
                c.translate(px, py);
                c.scale(0.9f + 0.1f * la, 0.9f + 0.1f * la);
                mRect.set(-w / 2f, -h / 2f, w / 2f, h / 2f);
                mPill.setAlpha(Math.round(220 * la));
                c.drawRoundRect(mRect, h / 2f, h / 2f, mPill);
                mRimP.setAlpha(Math.round(255 * la));
                c.drawRoundRect(mRect, h / 2f, h / 2f, mRimP);
                float bw = w - 24 * mDp;
                mRect.set(-bw / 2f, h / 2f - 11 * mDp, -bw / 2f + bw * clamp01(mLevelVal), h / 2f - 8 * mDp);
                mFill.setAlpha(Math.round(255 * la));
                c.drawRoundRect(mRect, 2 * mDp, 2 * mDp, mFill);
                mText.setTextSize(14 * mDp);
                mText.setAlpha(Math.round(255 * la));
                c.drawText(mLevelText, 0, 2 * mDp, mText);
                c.restore();
            }
        }

        private float mShadowFor = -1f;
        private float mGlowFor = -1f;
        private final Paint mGlow = new Paint(Paint.ANTI_ALIAS_FLAG);

        private int hit(float x, float y) {
            float r = mItemD / 2f * 1.15f;
            for (int i = 0; i < mActions.size(); i++) {
                float dx = x - mTx[i], dy = y - mTy[i];
                if (dx * dx + dy * dy <= r * r) return i;
            }
            return -1;
        }

        private void fire(int i) {
            Actions.run(getContext(), mActions.get(i), this, mMain);
        }

        @Override
        public void onLevel(String kind, float value, String text) {
            mLevelVal = value;
            mLevelText = text;
            mLevelUntil = SystemClock.uptimeMillis() + 1300;
            wake();
        }

        @Override
        public boolean onTouchEvent(MotionEvent e) {
            if (!mOpen) return false;
            mBall.mLastTouch = SystemClock.uptimeMillis();
            switch (e.getActionMasked()) {
                case MotionEvent.ACTION_DOWN:
                    mPressed = hit(e.getX(), e.getY());
                    if (mPressed < 0) {
                        close();
                    } else if (Qc.repeats(mActions.get(mPressed))) {
                        fire(mPressed);
                        mMain.postDelayed(mRepeat, 420);
                    }
                    wake();
                    return true;
                case MotionEvent.ACTION_MOVE:
                    if (mPressed >= 0 && hit(e.getX(), e.getY()) != mPressed) {
                        mPressed = -1;
                        mMain.removeCallbacks(mRepeat);
                        wake();
                    }
                    return true;
                case MotionEvent.ACTION_UP: {
                    int p = mPressed;
                    mPressed = -1;
                    mMain.removeCallbacks(mRepeat);
                    if (p >= 0 && !Qc.repeats(mActions.get(p))) {
                        close();
                        fire(p);
                    }
                    wake();
                    return true;
                }
                case MotionEvent.ACTION_CANCEL:
                    mPressed = -1;
                    mMain.removeCallbacks(mRepeat);
                    wake();
                    return true;
                default:
                    return true;
            }
        }
    }
}
