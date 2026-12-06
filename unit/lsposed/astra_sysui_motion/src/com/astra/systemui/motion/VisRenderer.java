package com.astra.systemui.motion;

import android.graphics.Bitmap;
import android.graphics.BlendMode;
import android.graphics.Canvas;
import android.graphics.LinearGradient;
import android.graphics.Matrix;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RadialGradient;
import android.graphics.RectF;
import android.graphics.Shader;

/**
 * The five looks, drawn allocation-free so every frame is a handful of rects,
 * one path and a few additive sprite blits (what keeps the 7862's Mali-G52 at
 * 60fps; a shader rebuilt per frame or a BlurMaskFilter would not).
 *
 * Two modes:
 *   NAV   - inside the bottom bar's volume capsule. The music only lights the
 *           part up to the volume; the rest keeps dim ticks, so the bar still
 *           reads as a volume control at a glance.
 *   STRIP - a thin, subtle band (status bar / quick settings edge), spectrum
 *           mirrored from the centre (bass in the middle).
 *
 * Styles: 1 LED Pulse, 2 Neon Wave, 3 Mirror Spectrum, 4 Plasma Tube, 5 Dot Matrix.
 */
public final class VisRenderer {

    public static final int MODE_NAV = 0;
    public static final int MODE_STRIP = 1;
    public static final int TICKS = 16;
    private static final int B = SpectrumEngine.BANDS;
    /** Bands above this carry little in car audio; the top few are left out. */
    private static final int USE_BANDS = 28;

    private static final int RED = 0xFFFF1A12;
    private static final int RED_HOT = 0xFFFF3A1E;
    private static final int RED_DIM = 0xFF2A0503;
    private static final int RED_DEEP = 0xFFB00A00;

    private final int mMode;
    private int mStyle = 1;

    /* ---- ballistics ---- */
    private final float[] mIn = new float[B];
    private final float[] mDisp = new float[B];
    private final float[] mPeak = new float[B];
    private float mBass;          // smoothed low end, drives glow size
    private float mEnergy;        // smoothed overall
    private float mAct;           // 0 idle .. 1 music (crossfade)
    private float mVol = 0.4f;    // shown volume 0..1 (spring)
    private float mVolV;          // spring velocity
    private float mVolTarget = 0.4f;
    private float mVolFlash;      // brief brighten after a volume change
    private float mTime;
    private boolean mVolInit;
    private float mGain = 0.8f;   // louder volume = bigger motion
    private float mScan;          // idle scanner 0..1 (ping-pong)
    private float mBreath;        // idle breathing 0..1
    private float mScanX;         // scanner x in the current NAV track
    private float mScanSp = 10f;  // its width unit

    /* ---- electricity: beat detection + sparks + lightning + shockwave ---- */
    private float mLowSlow, mLowPrev, mKickCool;
    private float mKick;          // 0..1, decays fast after a detected kick
    private float mHard;          // 0..1, how loud and dense the music is (with the volume)
    private int mKicks;           // count of kicks (hosts emit on change)
    private int mKicksDrawn;
    private int mEdgeKicks;       // kicks the EDGE scene already threw sparks for
    private float mIgniteT = 1f;  // 0..1 the seam lighting up as the bar slides in
    private float mShockT = 1f;   // 0..1 shockwave travel
    private float mShockA;        // its strength
    private float mBoltT;         // lightning re-roll timer
    private int mBoltSeed = 1;
    private int mSeed = 0x2545F491;
    private static final int NP = 48;
    private final float[] mPx = new float[NP], mPy = new float[NP], mVx = new float[NP], mVy = new float[NP],
            mLife = new float[NP], mMax = new float[NP];

    /* ---- the unit's volume (QF MCU volume, 0..32), shared by every renderer in the process ---- */
    private static volatile float sMasterVol = -1f;
    private static long sVolPollMs;
    private static java.lang.reflect.Method sPropGet;

    /** The bar knows the exact volume; it feeds it so nobody has to poll. */
    public static void feedVolume(float v) {
        sMasterVol = v < 0f ? 0f : (v > 1f ? 1f : v);
        sVolPollMs = android.os.SystemClock.uptimeMillis();
    }

    private static float masterVol() {
        long now = android.os.SystemClock.uptimeMillis();
        if (now - sVolPollMs > 500L) {
            sVolPollMs = now;
            try {
                if (sPropGet == null) {
                    sPropGet = Class.forName("android.os.SystemProperties").getMethod("get", String.class);
                }
                String v = (String) sPropGet.invoke(null, "persist.sys.main_volume");
                if (v != null && !v.isEmpty()) {
                    float f = Integer.parseInt(v.trim()) / 32f;
                    sMasterVol = f < 0f ? 0f : (f > 1f ? 1f : f);
                }
            } catch (Throwable ignored) {
                // keep the last value
            }
        }
        return sMasterVol < 0f ? 0.4f : sMasterVol;
    }

    /* ---- geometry (NAV) ---- */
    private final float[] mTickX = new float[TICKS];
    private float mTickW = 4f, mTickH = 20f;
    private boolean mHaveTicks;
    private final RectF mTrack = new RectF();

    /* ---- paints, all made once ---- */
    private final Paint mFill = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint mGrad = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint mStroke = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint mBloom = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint mSprite = new Paint(Paint.FILTER_BITMAP_FLAG);
    private final Path mPath = new Path();
    private final RectF mR = new RectF();
    private final RectF mDst = new RectF();
    private final Matrix mM = new Matrix();
    private Bitmap mGlow;          // soft red dot, additive
    private Bitmap mGlowWhite;     // soft white dot, additive
    private LinearGradient mMirrorShader;
    private LinearGradient mWaveShader;
    private LinearGradient mTubeShader;
    private float mShaderH = -1f, mShaderTop = -1f;

    public VisRenderer(int mode) {
        mMode = mode;
        mGlow = sprite(0xFFFF1A12, 64);
        mGlowWhite = sprite(0xFFFF5A3C, 48);
        mSprite.setBlendMode(BlendMode.PLUS);
        mBloom.setBlendMode(BlendMode.PLUS);
        mBloom.setStyle(Paint.Style.STROKE);
        mBloom.setStrokeCap(Paint.Cap.ROUND);
        mBloom.setStrokeJoin(Paint.Join.ROUND);
        mStroke.setStyle(Paint.Style.STROKE);
        mStroke.setStrokeCap(Paint.Cap.ROUND);
        mStroke.setStrokeJoin(Paint.Join.ROUND);
    }

    private static Bitmap sprite(int color, int size) {
        Bitmap b = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888);
        Canvas c = new Canvas(b);
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        int rgb = color & 0x00FFFFFF;
        p.setShader(new RadialGradient(size / 2f, size / 2f, size / 2f,
                new int[]{0xFF000000 | rgb, 0x99000000 | rgb, 0x33000000 | rgb, 0x0C000000 | rgb, rgb},
                new float[]{0f, 0.18f, 0.42f, 0.7f, 1f}, Shader.TileMode.CLAMP));
        c.drawCircle(size / 2f, size / 2f, size / 2f, p);
        return b;
    }

    public void setStyle(int style) {
        mStyle = style;
    }

    public int style() {
        return mStyle;
    }

    /** Tick centres in host coordinates (NAV): the LED styles line up with them. */
    public void setTicks(float[] cx, float w, float h) {
        if (cx == null || cx.length < TICKS) {
            mHaveTicks = false;
            return;
        }
        System.arraycopy(cx, 0, mTickX, 0, TICKS);
        mTickW = Math.max(2f, w);
        mTickH = Math.max(6f, h);
        mHaveTicks = true;
    }

    /** 0..1; animates with a critically damped spring and a short flash. */
    public void setVolume(float v, boolean flash) {
        v = v < 0f ? 0f : (v > 1f ? 1f : v);
        if (!mVolInit) {
            mVol = v;
            mVolInit = true;
        }
        if (flash && Math.abs(v - mVolTarget) > 0.001f) mVolFlash = 1f;
        mVolTarget = v;
        if (mMode == MODE_NAV) feedVolume(v);
    }

    /** True while something still moves (so the host can sleep otherwise). */
    public boolean animating() {
        return true;   // the idle scene moves too; hosts pause when hidden
    }

    /** One frame of ballistics. bands may be null (silence). */
    public void step(float dt, float[] bands, boolean active) {
        if (dt <= 0f) dt = 1f / 60f;
        if (dt > 0.05f) dt = 0.05f;
        mTime += dt;
        if (mTime > 3600f) mTime -= 3600f;

        float want = active ? 1f : 0f;
        mAct += (want - mAct) * (1f - (float) Math.exp(-(active ? 6f : 3.2f) * dt));
        if (mAct < 0.002f && !active) mAct = 0f;

        float g = 0.3f + 1.05f * masterVol();
        mGain += (g - mGain) * (1f - (float) Math.exp(-5f * dt));
        mScan = 0.5f - 0.5f * (float) Math.cos(mTime * 0.95f);
        mBreath = 0.5f + 0.5f * (float) Math.sin(mTime * 1.8f);

        float att = 1f - (float) Math.exp(-34f * dt);
        float rel = 1f - (float) Math.exp(-8.5f * dt);
        float sum = 0f, lo = 0f;
        for (int i = 0; i < B; i++) {
            float v = bands != null && active ? bands[i] : 0f;
            // volume gain with a soft knee: quiet = calm, loud = big motion
            float xg = v * mGain;
            v = Math.min(1f, xg * 1.35f / (1f + 0.35f * xg));
            mIn[i] = v;
            float d = mDisp[i];
            d += (v - d) * (v > d ? att : rel);
            mDisp[i] = d;
            float p = mPeak[i] - 0.9f * dt;
            mPeak[i] = d > p ? d : (p < 0f ? 0f : p);
            sum += d;
            if (i < 5) lo += d;
        }
        float e = sum / B;
        mEnergy += (e - mEnergy) * (1f - (float) Math.exp(-10f * dt));
        lo /= 5f;
        mBass += (lo - mBass) * (lo > mBass ? att : 1f - (float) Math.exp(-6f * dt));

        // kick = the low end jumping clearly above its own recent average
        float low = 0f;
        for (int i = 0; i < 4; i++) low += mIn[i];
        low /= 4f;
        float flux = low - mLowPrev;
        mLowPrev = low;
        mKickCool -= dt;
        if (active && mKickCool <= 0f && flux > 0.035f && low > mLowSlow * 1.22f + 0.07f) {
            float k = clamp01(0.35f + (low - mLowSlow) * 2.6f);
            mKick = Math.max(mKick, k);
            mKicks++;
            mKickCool = 0.11f;
            if (mHard > 0.2f || k > 0.75f) {
                mShockT = 0f;
                mShockA = k * (0.4f + 0.6f * mHard);
            }
        }
        mLowSlow += (low - mLowSlow) * (1f - (float) Math.exp(-2.5f * dt));
        mKick *= (float) Math.exp(-7.5f * dt);
        float hardNow = clamp01((mEnergy - 0.2f) / 0.38f) * clamp01(mGain / 0.9f);
        mHard += (hardNow - mHard) * (1f - (float) Math.exp(-(hardNow > mHard ? 2.5f : 0.8f) * dt));
        if (mShockT < 1f) mShockT = Math.min(1f, mShockT + dt / 0.42f);
        if (mIgniteT < 1f) mIgniteT = Math.min(1f, mIgniteT + dt / 0.38f);
        mBoltT -= dt;
        if (mBoltT <= 0f) {
            mBoltT = 0.045f;
            mBoltSeed = rnd();
        }
        // sparks: drag + a little gravity, fade by life
        float drag = (float) Math.exp(-3.2f * dt);
        for (int i = 0; i < NP; i++) {
            if (mLife[i] <= 0f) continue;
            mLife[i] -= dt;
            mVx[i] *= drag;
            mVy[i] = mVy[i] * drag + 60f * dt;
            mPx[i] += mVx[i] * dt;
            mPy[i] += mVy[i] * dt;
        }

        // volume spring (k=260, critically damped)
        float k = 260f, c = 2f * (float) Math.sqrt(k);
        float a = (mVolTarget - mVol) * k - mVolV * c;
        mVolV += a * dt;
        mVol += mVolV * dt;
        mVolFlash *= (float) Math.exp(-4f * dt);
    }

    /** Spectrum sampled at u in 0..1 (linear between bands). */
    private float sample(float u) {
        float f = (u < 0f ? 0f : (u > 1f ? 1f : u)) * (USE_BANDS - 1);
        int i = (int) f;
        float t = f - i;
        float a = mDisp[i];
        float b = i + 1 < B ? mDisp[i + 1] : a;
        return a + (b - a) * t;
    }

    private float samplePeak(float u) {
        int i = (int) ((u < 0f ? 0f : (u > 1f ? 1f : u)) * (USE_BANDS - 1) + 0.5f);
        return mPeak[i];
    }

    /** Gaussian bump around the idle scanner, 0..1 (NAV). */
    private float bump(float x) {
        float d = (x - mScanX) / (mScanSp * 2.4f);
        return (float) Math.exp(-d * d);
    }

    private void glow(Canvas c, Bitmap bmp, float cx, float cy, float w, float h, float alpha) {
        if (alpha <= 0.004f || w <= 0.5f || h <= 0.5f) return;
        mSprite.setAlpha(a255(alpha));
        mDst.set(cx - w / 2f, cy - h / 2f, cx + w / 2f, cy + h / 2f);
        c.drawBitmap(bmp, null, mDst, mSprite);
    }

    /** Diode colour by level: deep red, red, then towards white-hot. */
    private static int heat(float v) {
        if (v < 0.55f) return RED;
        float t = Math.min(1f, (v - 0.55f) / 0.45f);
        int g = (int) (0x1A + (0xD8 - 0x1A) * t * t);
        int b = (int) (0x12 + (0xC8 - 0x12) * t * t);
        return 0xFFFF0000 | (g << 8) | b;
    }

    private static int a255(float a) {
        int i = (int) (a * 255f);
        return i < 0 ? 0 : (i > 255 ? 255 : i);
    }

    private static float clamp01(float v) {
        return v < 0f ? 0f : (v > 1f ? 1f : v);
    }

    /* =================================================================== */

    /** NAV: draw into the volume track. */
    public void drawNav(Canvas c, RectF track) {
        mTrack.set(track);
        if (!mHaveTicks) {
            float sp = track.width() / TICKS;
            for (int i = 0; i < TICKS; i++) mTickX[i] = track.left + sp * (i + 0.5f);
            mTickH = track.height() * 0.62f;
            mTickW = 3f;
        }
        ensureShaders(track);
        float sp = (mTickX[TICKS - 1] - mTickX[0]) / (TICKS - 1);
        float x0 = mTickX[0] - sp / 2f;
        float lit = clamp01(mVol) * TICKS;                 // lit ticks, fractional
        float endX = x0 + lit * sp;
        // idle scanner sweeps the lit part (the whole track when the volume is ~0)
        float scanEnd = Math.max(endX, x0 + 4f * sp);
        mScanX = x0 + (scanEnd - x0) * mScan;
        mScanSp = sp;
        float idle = 1f - mAct;
        if (idle > 0.01f) {
            glow(c, mGlow, mScanX, track.centerY(), sp * (4.5f + 1.5f * mBreath), track.height() * 1.7f,
                    idle * (0.22f + 0.14f * mBreath));
        }
        switch (mStyle) {
            case 2: navWave(c, track, sp, lit, x0, endX); break;
            case 3: navMirror(c, track, sp, lit, x0, endX); break;
            case 4: navPlasma(c, track, sp, lit, x0, endX); break;
            case 5: navDots(c, track, sp, lit, x0, endX); break;
            default: navLed(c, track, sp, lit); break;
        }
        navElectric(c, track, sp, x0, endX);
    }

    /** Hard, loud music: kick flash over the lit part, lightning, sparks off the volume edge. */
    private void navElectric(Canvas c, RectF r, float sp, float x0, float endX) {
        if (mAct < 0.02f) return;
        float cy = r.centerY();
        float span = endX - x0;
        float k = mKick * mAct, e = mHard * mAct;
        if (k > 0.02f && span > 2f) {
            glow(c, mGlow, (x0 + endX) / 2f, cy, span * 1.25f, r.height() * (1.6f + 1.4f * k), k * (0.25f + 0.45f * e));
            glow(c, mGlowWhite, endX, cy, sp * (2f + 3f * k), sp * (2f + 3f * k), k * (0.4f + 0.5f * e));
        }
        if (takeKick() && span > 2f) emit(endX, cy, 3 + (int) (12 * e * mKick), 90f + 240f * e, 0.4f);
        drawSparks(c);
        if (e > 0.25f) {
            float flick = (mBoltSeed & 7) < 5 ? 1f : 0.35f;
            bolt(c, x0 + 2f, endX - 2f, cy, r.height() * (0.18f + 0.32f * k), (e - 0.25f) * 1.6f * (0.4f + 0.6f * k) * flick);
        }
    }

    private void ensureShaders(RectF r) {
        if (mShaderH == r.height() && mShaderTop == r.top) return;
        mShaderH = r.height();
        mShaderTop = r.top;
        float t = r.top, b = r.bottom;
        mMirrorShader = new LinearGradient(0, t + 2f, 0, b - 2f,
                new int[]{0xFFFF5A3C, 0xFFFF2414, RED_DEEP, 0xFFFF2414, 0xFFFF5A3C},
                new float[]{0f, 0.2f, 0.5f, 0.8f, 1f}, Shader.TileMode.CLAMP);
        mWaveShader = new LinearGradient(0, t, 0, b,
                new int[]{0x00FF1A12, 0x66FF1A12, 0xEEFF2A1A, 0x66FF1A12, 0x00FF1A12},
                new float[]{0f, 0.25f, 0.5f, 0.75f, 1f}, Shader.TileMode.CLAMP);
        mTubeShader = new LinearGradient(0, 0, 1, 0,
                new int[]{0xFF4A0000, 0xFFC00808, 0xFFFF2A18},
                new float[]{0f, 0.7f, 1f}, Shader.TileMode.CLAMP);
    }

    private void unlitTick(Canvas c, float x, float cy, float alpha) {
        mFill.setShader(null);
        mFill.setColor(RED_DIM);
        mFill.setAlpha(a255(alpha));
        float hw = mTickW / 2f, hh = mTickH / 2f;
        c.drawRoundRect(x - hw, cy - hh, x + hw, cy + hh, hw, hw, mFill);
    }

    /* 1 ---- LED Pulse: the stock ticks, but every lit one is a spectrum bar */
    private void navLed(Canvas c, RectF r, float sp, float lit) {
        float cy = r.centerY();
        float maxH = r.height() - 6f;
        float flash = mVolFlash * 0.5f;
        for (int i = 0; i < TICKS; i++) {
            float x = mTickX[i];
            float l = clamp01(lit - i);
            if (l <= 0f) {
                unlitTick(c, x, cy, 1f);
                continue;
            }
            float u = (i + 0.5f) / Math.max(1f, lit);
            float v = sample(u);
            float dyn = mTickH * 0.38f + (maxH - mTickH * 0.38f) * v;
            float bi = bump(x) * (1f - mAct);
            float h = mTickH + (dyn - mTickH) * mAct + (maxH - mTickH) * 0.55f * bi;
            float hw = mTickW * 0.75f + 0.8f * v * mAct;
            if (l < 1f) unlitTick(c, x, cy, 1f);
            // bloom behind the tick
            glow(c, mGlow, x, cy, sp * (1.8f + 1.8f * v * mAct), h * 2.1f,
                    l * (0.3f + 0.08f * mBreath * (1f - mAct) + 0.6f * v * mAct + 0.45f * bi + flash));
            mFill.setShader(null);
            mFill.setColor(RED);
            mFill.setAlpha(a255(l));
            c.drawRoundRect(x - hw, cy - h / 2f, x + hw, cy + h / 2f, hw, hw, mFill);
            // white-hot caps on the loud ones
            float hot = clamp01((v - 0.62f) / 0.38f) * mAct * l;
            if (hot > 0.01f) {
                glow(c, mGlowWhite, x, cy - h / 2f + 1f, sp * 0.9f, sp * 0.9f, hot * 0.9f);
                glow(c, mGlowWhite, x, cy + h / 2f - 1f, sp * 0.9f, sp * 0.9f, hot * 0.9f);
            }
        }
    }

    /* 2 ---- Neon Wave: a mirrored glowing envelope up to the volume */
    private void navWave(Canvas c, RectF r, float sp, float lit, float x0, float endX) {
        float cy = r.centerY();
        for (int i = 0; i < TICKS; i++) {
            if (lit - i < 1f) unlitTick(c, mTickX[i], cy, 0.75f);
        }
        float span = endX - x0;
        if (span < 2f) return;
        float half = r.height() * 0.5f - 3f;
        int n = Math.max(6, (int) (span / 6f));
        // top edge left -> right, bottom edge right -> left
        mPath.rewind();
        for (int k = 0; k <= n; k++) {
            float u = k / (float) n;
            float env = (float) Math.sin(Math.PI * Math.min(1f, u * 1.04f)) * 0.25f + 0.75f;
            float idle = 1.6f + 0.8f * (float) Math.sin(mTime * 2.2f + u * 9f);
            float x = x0 + span * u;
            float amp = (1.5f + (half - 1.5f) * sample(u) * env) * mAct
                    + (idle + half * 0.6f * bump(x)) * (1f - mAct);
            if (k == 0) mPath.moveTo(x, cy - amp);
            else mPath.lineTo(x, cy - amp);
        }
        for (int k = n; k >= 0; k--) {
            float u = k / (float) n;
            float env = (float) Math.sin(Math.PI * Math.min(1f, u * 1.04f)) * 0.25f + 0.75f;
            float idle = 1.6f + 0.8f * (float) Math.sin(mTime * 2.2f + u * 9f);
            float x = x0 + span * u;
            float amp = (1.5f + (half - 1.5f) * sample(u) * env) * mAct
                    + (idle + half * 0.6f * bump(x)) * (1f - mAct);
            mPath.lineTo(x, cy + amp);
        }
        mPath.close();
        mFill.setShader(mWaveShader);
        mFill.setAlpha(255);
        c.drawPath(mPath, mFill);
        mFill.setShader(null);

        mBloom.setColor(0xFFFF1A12);
        mBloom.setStrokeWidth(7.5f);
        mBloom.setAlpha(a255(0.28f + 0.3f * mEnergy * mAct));
        c.drawPath(mPath, mBloom);
        mStroke.setColor(RED_HOT);
        mStroke.setStrokeWidth(1.6f);
        mStroke.setAlpha(230);
        c.drawPath(mPath, mStroke);

        // white-hot core line
        mStroke.setColor(0xFFFF4A2E);
        mStroke.setStrokeWidth(1f);
        mStroke.setAlpha(a255(0.25f + 0.6f * mEnergy * mAct));
        c.drawLine(x0 + 2f, cy, endX - 2f, cy, mStroke);

        // the orb on the volume edge
        float orb = sp * (1.4f + 1.4f * mBass * mAct) + mVolFlash * sp;
        glow(c, mGlow, endX, cy, orb * 1.8f, orb * 1.4f, 0.55f + 0.4f * mBass * mAct);
        glow(c, mGlowWhite, endX, cy, orb * 0.55f, orb * 0.55f, 0.7f);
    }

    /* 3 ---- Mirror Spectrum: dense bars mirrored around the centre, peak caps */
    private void navMirror(Canvas c, RectF r, float sp, float lit, float x0, float endX) {
        float cy = r.centerY();
        for (int i = 0; i < TICKS; i++) {
            if (lit - i < 1f) unlitTick(c, mTickX[i], cy, 0.7f);
        }
        float span = endX - x0;
        if (span < 3f) return;
        float pitch = 4f, bw = 2.2f;
        float half = r.height() * 0.5f - 2.5f;
        int n = (int) (span / pitch);
        mFill.setShader(mMirrorShader);
        mFill.setAlpha(255);
        for (int k = 0; k < n; k++) {
            float x = x0 + pitch * (k + 0.5f);
            float u = (k + 0.5f) / n;
            float v = sample(u);
            float h = 1.4f + (half - 1.4f) * v * mAct + (2.2f + half * 0.65f * bump(x)) * (1f - mAct);
            c.drawRect(x - bw / 2f, cy - h, x + bw / 2f, cy + h, mFill);
        }
        mFill.setShader(null);
        // soft bloom row
        for (int k = 0; k < n; k += 3) {
            float u = (k + 1.5f) / n;
            float v = sample(u) * mAct;
            glow(c, mGlow, x0 + pitch * (k + 1.5f), cy, pitch * 4f, half * (1.2f + 2.2f * v), 0.12f + 0.35f * v);
        }
        // falling peak caps
        mFill.setColor(0xFFFF1A12);
        for (int k = 0; k < n; k++) {
            float u = (k + 0.5f) / n;
            float p = samplePeak(u) * mAct;
            if (p < 0.08f) continue;
            float x = x0 + pitch * (k + 0.5f);
            float h = 1.4f + (half - 1.4f) * p;
            mFill.setAlpha(a255(0.18f + 0.4f * p));
            c.drawRect(x - bw / 2f, cy - h - 1.8f, x + bw / 2f, cy - h - 0.6f, mFill);
            c.drawRect(x - bw / 2f, cy + h + 0.6f, x + bw / 2f, cy + h + 1.8f, mFill);
        }
    }

    /* 4 ---- Plasma Tube: a glass tube filled to the volume, plasma flowing in it */
    private void navPlasma(Canvas c, RectF r, float sp, float lit, float x0, float endX) {
        float cy = r.centerY();
        float th = Math.min(r.height() - 8f, 16f);
        float rad = th / 2f;
        float x1 = mTickX[TICKS - 1] + sp / 2f;
        // empty glass
        mFill.setShader(null);
        mFill.setColor(0xFF1A0605);
        mFill.setAlpha(255);
        c.drawRoundRect(x0, cy - rad, x1, cy + rad, rad, rad, mFill);
        float span = endX - x0;
        if (span > 1f) {
            // liquid, gradient stretched to the filled length
            mM.setScale(Math.max(1f, span), 1f);
            mM.postTranslate(x0, 0f);
            mTubeShader.setLocalMatrix(mM);
            mFill.setShader(mTubeShader);
            mFill.setAlpha(a255(0.75f + 0.25f * mAct));
            mR.set(x0, cy - rad, Math.max(x0 + 2f * rad, endX), cy + rad);
            c.drawRoundRect(mR, rad, rad, mFill);
            mFill.setShader(null);
            c.save();
            c.clipRect(mR);

            // plasma blobs riding the flow, sized by the bass
            float speed = 0.18f + 0.9f * mEnergy * mAct;
            for (int k = 0; k < 4; k++) {
                float ph = (mTime * speed + k * 0.27f) % 1f;
                float bx = x0 + span * ph;
                float v = sample(ph);
                float sz = th * (1.6f + 2.2f * v * mAct + 1.2f * mBass * mAct);
                glow(c, mGlow, bx, cy, sz * 1.8f, sz * 0.9f, 0.25f + 0.5f * v * mAct);
            }
            // turbulent white-hot filament
            int n = Math.max(6, (int) (span / 5f));
            mPath.rewind();
            for (int k = 0; k <= n; k++) {
                float u = k / (float) n;
                float x = x0 + 3f + (span - 6f) * u;
                float amp = rad * 0.55f * (0.15f + 0.85f * sample(u)) * mAct + 0.6f;
                float y = cy + amp * ((float) Math.sin(u * 23f - mTime * 9f) * 0.6f
                        + (float) Math.sin(u * 51f + mTime * 13f) * 0.4f);
                if (k == 0) mPath.moveTo(x, y);
                else mPath.lineTo(x, y);
            }
            mBloom.setColor(0xFFFF1A12);
            mBloom.setStrokeWidth(5.5f);
            mBloom.setAlpha(a255(0.25f + 0.45f * mEnergy * mAct));
            c.drawPath(mPath, mBloom);
            mStroke.setColor(0xFFFF4A2E);
            mStroke.setStrokeWidth(1.1f);
            mStroke.setAlpha(a255(0.35f + 0.65f * mEnergy * mAct));
            c.drawPath(mPath, mStroke);
            c.restore();
            // meniscus at the volume edge
            glow(c, mGlow, endX, cy, th * (2.2f + 1.5f * mBass * mAct) + mVolFlash * th,
                    th * 2.4f, 0.5f + 0.4f * mBass * mAct);
        }
        // segment lines keep the LED rhythm of the stock bar
        mFill.setColor(0xFF000000);
        mFill.setAlpha(120);
        for (int i = 1; i < TICKS; i++) {
            float x = mTickX[i] - sp / 2f;
            c.drawRect(x - 0.6f, cy - rad, x + 0.6f, cy + rad, mFill);
        }
        // clean OLED surface: no hairline border stroke on top rim
    }

    /* 5 ---- Dot Matrix: LED dots like Astra's dot font, mirrored rows */
    private final float[] mDotPts = new float[TICKS * 2 * 5 * 2];

    private void navDots(Canvas c, RectF r, float sp, float lit, float x0, float endX) {
        float cy = r.centerY();
        int cols = TICKS * 2;
        float pitch = sp / 2f;
        float rowPitch = Math.min(pitch, (r.height() - 6f) / 5f);
        float dr = Math.min(pitch, rowPitch) * 0.34f;
        // pass 1: every dark dot in a single drawPoints call
        int np = 0;
        for (int k = 0; k < cols; k++) {
            float x = x0 + pitch * (k + 0.5f);
            boolean on = x < endX;
            float reach = on ? reachOf(x, x0, endX) : -1f;
            for (int row = -2; row <= 2; row++) {
                if (on && reach - Math.abs(row) + 0.5f > 0.02f) continue;
                mDotPts[np++] = x;
                mDotPts[np++] = cy + row * rowPitch;
            }
        }
        mStroke.setShader(null);
        mStroke.setColor(0xFF2E0907);
        mStroke.setAlpha(255);
        mStroke.setStrokeWidth(dr * 2f);
        if (np > 0) c.drawPoints(mDotPts, 0, np, mStroke);
        // pass 2: lit columns, one glow per column + the dots
        for (int k = 0; k < cols; k++) {
            float x = x0 + pitch * (k + 0.5f);
            if (x >= endX) break;
            float reach = reachOf(x, x0, endX);
            float u = (x - x0) / Math.max(1f, endX - x0);
            float v = sample(u) * mAct;
            float colH = (Math.min(2.5f, reach) * 2f) * rowPitch;
            glow(c, mGlow, x, cy, pitch * 3.2f, colH + rowPitch * 2.5f, 0.14f + 0.42f * v);
            for (int row = -2; row <= 2; row++) {
                float l = clamp01(reach - Math.abs(row) + 0.5f);
                if (l <= 0.02f) continue;
                boolean tip = Math.abs(row) == 2 || (Math.abs(row) + 1f > reach - 0.5f && v > 0.5f);
                mFill.setShader(null);
                mFill.setColor(tip ? RED_HOT : RED);
                mFill.setAlpha(a255(0.35f + 0.65f * l));
                c.drawCircle(x, cy + row * rowPitch, dr * (1f + 0.18f * v), mFill);
            }
        }
        if (mVolFlash > 0.02f) glow(c, mGlow, endX, cy, sp * 3f, r.height() * 1.6f, mVolFlash * 0.6f);
    }

    /** Rows lit from the centre out: idle shows the centre three, music 1..5. */
    private float reachOf(float x, float x0, float endX) {
        float u = (x - x0) / Math.max(1f, endX - x0);
        float v = sample(u) * mAct;
        return (1.2f + 1.7f * bump(x)) * (1f - mAct) + (0.6f + 2.4f * v) * mAct;
    }

    /* =================================================================== */

    /** STRIP: subtle full-width band; intensity 0..1 scales everything. */
    public void drawStrip(Canvas c, RectF r, float intensity) {
        float a = mAct * intensity;
        ensureShaders(r);
        float cx = r.centerX();
        float halfW = r.width() / 2f;
        float cy = r.centerY();
        float h = r.height();
        float ia = (1f - mAct) * intensity;
        if (ia > 0.01f) idleShimmer(c, cx, cy, halfW, h, ia);
        if (a <= 0.01f) return;
        shock(c, cx, cy, halfW, h, intensity);
        // shared underglow: soft light pools that breathe with the spectrum
        for (int k = 0; k < 8; k++) {
            float u = (k + 0.5f) / 8f;
            float v = sample(u);
            float off = halfW * u;
            float gw = halfW / 3.2f, gh = h * (2.2f + 2.4f * v);
            float ga = a * (0.06f + 0.3f * v * v);
            glow(c, mGlow, cx + off, cy, gw, gh, ga);
            glow(c, mGlow, cx - off, cy, gw, gh, ga);
        }
        switch (mStyle) {
            case 2: { // neon line
                int n = 64;
                mPath.rewind();
                for (int k = 0; k <= n; k++) {
                    float u = k / (float) n;
                    float d = Math.abs(u - 0.5f) * 2f;
                    float amp = (h * 0.45f) * sample(d) * (1f - d * 0.4f);
                    float y = cy - amp * (float) Math.sin(u * 40f + mTime * 6f);
                    float x = r.left + r.width() * u;
                    if (k == 0) mPath.moveTo(x, y);
                    else mPath.lineTo(x, y);
                }
                mBloom.setColor(0xFFFF1A12);
                mBloom.setStrokeWidth(6.5f);
                mBloom.setAlpha(a255(0.3f * a));
                c.drawPath(mPath, mBloom);
                mStroke.setColor(RED_HOT);
                mStroke.setStrokeWidth(1.3f);
                mStroke.setAlpha(a255(0.85f * a));
                c.drawPath(mPath, mStroke);
                break;
            }
            case 3: { // mirror bars from the bottom edge
                float pitch = 5f;
                int n = (int) (halfW / pitch);
                mFill.setShader(null);
                for (int k = 0; k < n; k++) {
                    float u = k / (float) n;
                    float v = sample(u);
                    float bh = 1.5f + (h - 1.5f) * v;
                    mFill.setColor(v > 0.72f ? RED_HOT : RED);
                    mFill.setAlpha(a255(a * (0.5f + 0.5f * v)));
                    float dx = pitch * (k + 0.5f);
                    c.drawRect(cx + dx - 1.2f, r.bottom - bh, cx + dx + 1.2f, r.bottom, mFill);
                    c.drawRect(cx - dx - 1.2f, r.bottom - bh, cx - dx + 1.2f, r.bottom, mFill);
                }
                break;
            }
            case 4: { // plasma glow line
                mStroke.setColor(RED);
                mStroke.setStrokeWidth(1.2f);
                mStroke.setAlpha(a255(0.5f * a));
                c.drawLine(r.left, cy, r.right, cy, mStroke);
                for (int k = 0; k < 14; k++) {
                    float u = k / 13f;
                    float v = sample(u);
                    float off = halfW * u;
                    float w = halfW / 5f * (0.6f + v);
                    glow(c, mGlow, cx + off, cy, w, h * (1.5f + 2.5f * v), a * (0.1f + 0.5f * v));
                    if (k > 0) glow(c, mGlow, cx - off, cy, w, h * (1.5f + 2.5f * v), a * (0.1f + 0.5f * v));
                }
                break;
            }
            case 5: { // dot row
                float pitch = 8f;
                int n = (int) (halfW / pitch);
                mFill.setShader(null);
                for (int k = 0; k < n; k++) {
                    float u = k / (float) n;
                    float v = sample(u);
                    mFill.setColor(v > 0.7f ? RED_HOT : RED);
                    mFill.setAlpha(a255(a * (0.12f + 0.88f * v)));
                    float dx = pitch * (k + 0.5f);
                    float rr = 1.2f + 0.9f * v;
                    c.drawCircle(cx + dx, cy, rr, mFill);
                    c.drawCircle(cx - dx, cy, rr, mFill);
                }
                break;
            }
            default: { // LED segments
                float pitch = 12f;
                int n = (int) (halfW / pitch);
                mFill.setShader(null);
                for (int k = 0; k < n; k++) {
                    float u = k / (float) n;
                    float v = sample(u);
                    float sh = 1f + (h - 1f) * v;
                    mFill.setColor(RED);
                    mFill.setAlpha(a255(a * (0.25f + 0.7f * v)));
                    float dx = pitch * (k + 0.5f);
                    c.drawRoundRect(cx + dx - 4f, cy - sh / 2f, cx + dx + 4f, cy + sh / 2f, 1.5f, 1.5f, mFill);
                    c.drawRoundRect(cx - dx - 4f, cy - sh / 2f, cx - dx + 4f, cy + sh / 2f, 1.5f, 1.5f, mFill);
                }
                break;
            }
        }
    }

    /** Two soft lights drifting out of the centre, a faint line between: idle STRIP/EDGE. */
    private void idleShimmer(Canvas c, float cx, float cy, float halfW, float h, float ia) {
        mStroke.setShader(null);
        mStroke.setColor(RED);
        mStroke.setStrokeWidth(1f);
        mStroke.setAlpha(a255(ia * (0.08f + 0.06f * mBreath)));
        c.drawLine(cx - halfW, cy, cx + halfW, cy, mStroke);
        for (int k = 0; k < 2; k++) {
            float ph = (mTime * 0.22f + k * 0.5f) % 1f;
            float e = ph * (2f - ph);                     // ease out
            float off = halfW * e;
            float al = ia * 0.42f * (float) Math.sin(Math.PI * ph);
            float gw = halfW * (0.22f + 0.2f * ph), gh = h * 3.2f;
            glow(c, mGlow, cx + off, cy, gw, gh, al);
            glow(c, mGlow, cx - off, cy, gw, gh, al);
        }
        glow(c, mGlow, cx, cy, halfW * (0.35f + 0.1f * mBreath), h * 3.5f, ia * (0.12f + 0.1f * mBreath));
        // twinkles: a few diodes along the line flick on and off
        for (int k = 0; k < 6; k++) {
            float ph = (mTime * (0.5f + 0.13f * k) + k * 0.37f) % 1f;
            if (ph > 0.22f) continue;
            float tw = (float) Math.sin(Math.PI * ph / 0.22f);
            int hsh = (k * 73856093) ^ (int) (mTime * (0.5f + 0.13f * k) + k * 0.37f) * 19349663;
            float u = ((hsh >>> 8) & 0xFFFF) / 65535f * 2f - 1f;
            glow(c, mGlowWhite, cx + halfW * u, cy, 7f, 5f, ia * 0.55f * tw);
            glow(c, mGlow, cx + halfW * u, cy, 26f, 12f, ia * 0.35f * tw);
        }
        // electric crawl: every few seconds a charge runs out along the line, crackling
        float cp = (mTime * 0.31f) % 1f;
        if (cp < 0.45f) {
            float t = cp / 0.45f;
            float pos = halfW * (1f - (1f - t) * (1f - t));
            float al = ia * (float) Math.sin(Math.PI * t);
            for (int sgn = -1; sgn <= 1; sgn += 2) {
                float x = cx + sgn * pos;
                glow(c, mGlowWhite, x, cy, 12f, 6f, al * 0.9f);
                glow(c, mGlow, x, cy, 54f, 18f, al * 0.6f);
                float tail = 26f + 30f * t;
                bolt(c, sgn > 0 ? x - tail : x, sgn > 0 ? x : x + tail, cy, 2.5f, al * 0.7f, sgn + 7);
            }
        }
    }

    /**
     * EDGE: a light seam along the top (or bottom) edge of a bar. The music lights
     * it from the centre out (bass in the middle) with glow pools spilling into the
     * bar; idle it is a faint seam with two lights drifting outward.
     */
    public void drawEdge(Canvas c, RectF r, boolean atTop, float intensity) {
        float cx = r.centerX();
        float halfW = r.width() / 2f;
        float y = atTop ? r.top + 0.75f : r.bottom - 0.75f;
        float a = mAct * intensity;
        float ia = (1f - mAct) * intensity;
        if (ia > 0.01f) idleShimmer(c, cx, y, halfW, 8f, ia);
        if (mIgniteT < 1f) {
            float t = mIgniteT;
            float reach = halfW * (1f - (1f - t) * (1f - t) * (1f - t));
            float fade = t < 0.6f ? 1f : 1f - (t - 0.6f) / 0.4f;
            mFill.setShader(null);
            mFill.setColor(RED_HOT);
            mFill.setAlpha(a255(intensity * fade * 0.9f));
            c.drawRect(cx - reach, y - 0.9f, cx + reach, y + 0.9f, mFill);
            glow(c, mGlowWhite, cx + reach, y, 26f, 10f, intensity * fade);
            glow(c, mGlowWhite, cx - reach, y, 26f, 10f, intensity * fade);
            glow(c, mGlow, cx + reach, y, 90f, 34f, intensity * fade * 0.8f);
            glow(c, mGlow, cx - reach, y, 90f, 34f, intensity * fade * 0.8f);
        }
        if (a <= 0.01f) return;
        // spill: glow pools sized by their band
        for (int k = 0; k < 10; k++) {
            float u = (k + 0.5f) / 10f;
            float v = sample(u);
            float off = halfW * u;
            float gw = halfW / 4f, gh = 10f + 46f * v;
            float ga = a * (0.08f + 0.55f * v * v);
            glow(c, mGlow, cx + off, y, gw, gh, ga);
            glow(c, mGlow, cx - off, y, gw, gh, ga);
        }
        // bass bloom in the middle
        glow(c, mGlow, cx, y, halfW * (0.5f + 0.9f * mBass), 26f + 60f * mBass, a * (0.15f + 0.6f * mBass));
        // the seam itself: segments lit by the spectrum, white-hot where loud
        int n = 32;
        float segW = halfW / n;
        mFill.setShader(null);
        for (int k = 0; k < n; k++) {
            float u = (k + 0.5f) / n;
            float v = sample(u);
            mFill.setColor(heat(v));
            mFill.setAlpha(a255(a * (0.22f + 0.78f * v)));
            float x = cx + segW * k;
            c.drawRect(x, y - 0.9f, x + segW - 0.5f, y + 0.9f, mFill);
            x = cx - segW * (k + 1);
            c.drawRect(x + 0.5f, y - 0.9f, x + segW, y + 0.9f, mFill);
            if (v > 0.8f) {
                glow(c, mGlowWhite, cx + segW * (k + 0.5f), y, segW * 2.2f, 7f, a * (v - 0.8f) * 3f);
                glow(c, mGlowWhite, cx - segW * (k + 0.5f), y, segW * 2.2f, 7f, a * (v - 0.8f) * 3f);
            }
        }
        // crackle: short arcs jump on the loudest parts of the seam, all the time
        for (int k = 0; k < 4; k++) {
            float u = (k + 0.5f) / 4f * 0.8f;
            float v = sample(u);
            if (v < 0.42f) continue;
            float x = halfW * u;
            float len = segW * (3f + 5f * v);
            float al = a * (v - 0.42f) * 2.2f * ((mBoltSeed >>> (k * 3) & 3) != 0 ? 1f : 0.35f);
            float yy = y + (atTop ? 2f : -2f);
            bolt(c, cx + x - len / 2f, cx + x + len / 2f, yy, 2f + 5f * v, al, k + 1);
            bolt(c, cx - x - len / 2f, cx - x + len / 2f, yy, 2f + 5f * v, al, k + 11);
        }
        // sparks fly off the seam into the bar on every kick
        if (mEdgeKicks != mKicks) {
            mEdgeKicks = mKicks;
            if (mAct > 0.2f) {
                int ns = 3 + (int) (7f * mHard);
                for (int k = 0; k < ns; k++) {
                    float x = cx + (rndf() * 2f - 1f) * halfW * (0.3f + 0.7f * mBass);
                    emit(x, y, 1, 90f + 260f * mHard, atTop ? -0.6f : 0.6f);
                }
            }
        }
        drawSparks(c);
        // kick: the whole seam flares, a shockwave races out, lightning crackles on it
        float kk = mKick * a;
        if (kk > 0.02f) glow(c, mGlow, cx, y, halfW * 2.2f, 30f + 40f * kk, kk * (0.25f + 0.4f * mHard));
        shock(c, cx, y, halfW, 12f, intensity);
        float e = mHard * a;
        if (kk > 0.05f) {
            // white-hot core along the lit middle on a kick
            mFill.setColor(0xFFFF5A3C);
            mFill.setAlpha(a255(kk * (0.5f + 0.5f * mHard)));
            float cw = halfW * (0.35f + 0.6f * mBass);
            c.drawRect(cx - cw, y - 0.5f, cx + cw, y + 0.5f, mFill);
        }
        if (e > 0.18f) {
            float len = halfW * (0.25f + 0.5f * mKick);
            float flick = (mBoltSeed & 3) != 0 ? 1f : 0.3f;
            bolt(c, cx - len, cx + len, y + (atTop ? 3f : -3f), 5f + 9f * mKick, (e - 0.18f) * 1.8f * flick);
        }
    }

    private int rnd() {
        mSeed ^= mSeed << 13;
        mSeed ^= mSeed >>> 17;
        mSeed ^= mSeed << 5;
        return mSeed;
    }

    private float rndf() {
        return (rnd() >>> 8) / 16777216f;
    }

    /** The bar slides in: light the seam from the centre out. */
    public void ignite() {
        mIgniteT = 0f;
    }

    public float kick() {
        return mKick * mAct;
    }

    /** How "electric" the scene is: loud, dense music at a high volume. */
    public float elec() {
        return mHard * mAct;
    }

    /** True once per detected kick (for hosts that emit their own sparks). */
    public boolean takeKick() {
        if (mKicksDrawn == mKicks) return false;
        mKicksDrawn = mKicks;
        return mAct > 0.2f;
    }

    /** Sparks from a point; speed in px/s. */
    public void emit(float x, float y, int count, float speed, float upBias) {
        for (int n = 0; n < count; n++) {
            int best = 0;
            for (int i = 0; i < NP; i++) {
                if (mLife[i] <= 0f) { best = i; break; }
                if (mLife[i] < mLife[best]) best = i;
            }
            float ang = (float) (rndf() * Math.PI * 2);
            float sp = speed * (0.35f + 0.65f * rndf());
            mPx[best] = x;
            mPy[best] = y;
            mVx[best] = (float) Math.cos(ang) * sp * 1.6f;
            mVy[best] = (float) Math.sin(ang) * sp * 0.7f - upBias * sp;
            mMax[best] = mLife[best] = 0.25f + 0.35f * rndf();
        }
    }

    public void drawSparks(Canvas c) {
        for (int i = 0; i < NP; i++) {
            float l = mLife[i];
            if (l <= 0f) continue;
            float k = l / mMax[i];
            glow(c, mGlow, mPx[i], mPy[i], 9f * k + 3f, 9f * k + 3f, 0.7f * k);
            mFill.setShader(null);
            mFill.setColor(0xFFFF5A3C);
            mFill.setAlpha(a255(k));
            c.drawCircle(mPx[i], mPy[i], 0.7f + 0.9f * k, mFill);
        }
    }

    /** A jagged lightning bolt from (x0,y) to (x1,y), re-rolled ~22 times a second. */
    private void bolt(Canvas c, float x0, float x1, float y, float amp, float alpha) {
        bolt(c, x0, x1, y, amp, alpha, 0);
    }

    private void bolt(Canvas c, float x0, float x1, float y, float amp, float alpha, int salt) {
        if (alpha <= 0.02f || x1 - x0 < 6f) return;
        int save = mSeed;
        mSeed = (mBoltSeed ^ (salt * 0x9E3779B9)) | 1;
        int n = Math.max(5, (int) ((x1 - x0) / 9f));
        mPath.rewind();
        mPath.moveTo(x0, y);
        for (int k = 1; k < n; k++) {
            float u = k / (float) n;
            float env = (float) Math.sin(Math.PI * u);
            mPath.lineTo(x0 + (x1 - x0) * u + (rndf() - 0.5f) * 4f, y + (rndf() * 2f - 1f) * amp * env);
        }
        mPath.lineTo(x1, y);
        mSeed = save;
        mBloom.setShader(null);
        mBloom.setColor(0xFFFF1A12);
        mBloom.setStrokeWidth(5f);
        mBloom.setAlpha(a255(alpha * 0.55f));
        c.drawPath(mPath, mBloom);
        mStroke.setShader(null);
        mStroke.setColor(0xFFFF5A3C);
        mStroke.setStrokeWidth(1.1f);
        mStroke.setAlpha(a255(alpha));
        c.drawPath(mPath, mStroke);
    }

    /** Shockwave: two lights racing outward from the centre after a hard kick. */
    private void shock(Canvas c, float cx, float y, float halfW, float h, float intensity) {
        if (mShockT >= 1f || mShockA <= 0.02f) return;
        float t = mShockT;
        float pos = halfW * (1f - (1f - t) * (1f - t) * (1f - t));
        float a = mShockA * (1f - t) * intensity;
        glow(c, mGlow, cx + pos, y, 70f, h * 3.2f, a);
        glow(c, mGlow, cx - pos, y, 70f, h * 3.2f, a);
        glow(c, mGlowWhite, cx + pos, y, 22f, h * 1.2f, a);
        glow(c, mGlowWhite, cx - pos, y, 22f, h * 1.2f, a);
    }

    /** No music and nothing left of the last fade: only the idle scene moves. */
    public boolean isIdle() {
        return mAct < 0.01f && Math.abs(mVol - mVolTarget) < 0.002f && mVolFlash < 0.02f;
    }

        public float bass() {
        return mBass * mAct;
    }

    public float energy() {
        return mEnergy * mAct;
    }
}
