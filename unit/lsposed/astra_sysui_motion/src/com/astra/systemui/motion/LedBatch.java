package com.astra.systemui.motion;

import android.graphics.BlendMode;
import android.graphics.Canvas;
import android.graphics.Paint;

/**
 * Real-LED look for every HUD light: a diode is a dark lens when off, a red
 * point when lit and white-hot when driven hard, with a soft bloom around it.
 *
 * Diodes are collected per frame with {@link #add} and drawn in one go by
 * {@link #flush}: levels are quantised into a few brightness steps and each
 * step is one drawPoints call per layer (off lens, two bloom halos, core), so a
 * few hundred diodes cost about thirty draw calls whatever their number.
 */
final class LedBatch {

    private static final int NB = 9;
    private static final int OFF = 0xFF1C0705;

    private final float[][] mPts = new float[NB][];
    private final int[] mCnt = new int[NB];
    private float[] mOff;
    private int mOffCnt;
    private final Paint mCore = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint mBloom = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint mLens = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final int[] mCoreCol = new int[NB];

    LedBatch() {
        mCore.setStrokeCap(Paint.Cap.ROUND);
        mLens.setStrokeCap(Paint.Cap.ROUND);
        mLens.setColor(OFF);
        mBloom.setStrokeCap(Paint.Cap.ROUND);
        mBloom.setBlendMode(BlendMode.PLUS);
        for (int b = 0; b < NB; b++) {
            float l = (b + 0.5f) / NB;
            mCoreCol[b] = coreColor(l);
        }
        ensure(64);
    }

    /** Diode colour at drive level l: deep red, red, then whitening to white-hot. */
    static int coreColor(float l) {
        int r, g, bl;
        if (l < 0.55f) {
            float t = l / 0.55f;
            r = (int) (0x70 + (0xFF - 0x70) * t);
            g = (int) (0x08 + (0x1A - 0x08) * t);
            bl = (int) (0x06 + (0x12 - 0x06) * t);
        } else {
            float t = Math.min(1f, (l - 0.55f) / 0.45f);
            t = t * t;
            r = 0xFF;
            // the loudest LEDs burn brighter red, never towards white (that read as pink)
            g = (int) (0x1A + (0x46 - 0x1A) * t);
            bl = (int) (0x12 + (0x2A - 0x12) * t);
        }
        return 0xFF000000 | (r << 16) | (g << 8) | bl;
    }

    private void ensure(int n) {
        for (int b = 0; b < NB; b++) {
            if (mPts[b] == null || mPts[b].length < n * 2) mPts[b] = new float[n * 2];
        }
        if (mOff == null || mOff.length < n * 2) mOff = new float[n * 2];
    }

    /** Start a frame of at most n diodes. */
    void begin(int n) {
        ensure(n);
        for (int b = 0; b < NB; b++) mCnt[b] = 0;
        mOffCnt = 0;
    }

    /** One diode at (x, y) driven at level 0..1 (values above 1 clip). */
    void add(float x, float y, float lvl) {
        // the lens is always there, lit or not: you see the strip, like a real one
        mOff[mOffCnt * 2] = x;
        mOff[mOffCnt * 2 + 1] = y;
        mOffCnt++;
        if (lvl < 0.045f) return;
        int b = (int) (lvl * NB);
        if (b >= NB) b = NB - 1;
        float[] p = mPts[b];
        int i = mCnt[b] * 2;
        if (i + 1 >= p.length) return;
        p[i] = x;
        p[i + 1] = y;
        mCnt[b]++;
    }

    /**
     * Draw the frame. r = core radius in px; alpha scales everything (fades);
     * bloom scales the halo strength (0 = bare diodes).
     */
    void flush(Canvas c, float r, float alpha, float bloom) {
        if (alpha <= 0.004f) return;
        mLens.setStrokeWidth(r * 2.1f);
        mLens.setAlpha(Math.round(255 * Math.min(1f, alpha)));
        if (mOffCnt > 0) c.drawPoints(mOff, 0, mOffCnt * 2, mLens);
        if (bloom > 0.01f) {
            // wide soft halo, then a tighter one: reads as a diffused glow
            for (int pass = 0; pass < 2; pass++) {
                mBloom.setStrokeWidth(r * (pass == 0 ? 9f : 4.6f));
                for (int b = 0; b < NB; b++) {
                    if (mCnt[b] == 0) continue;
                    float l = (b + 0.5f) / NB;
                    float a = (pass == 0 ? 0.07f : 0.2f) * (float) Math.pow(l, 1.3f) * bloom * alpha;
                    if (a < 0.006f) continue;
                    mBloom.setColor(l > 0.8f ? 0xFFFF3A1E : 0xFFFF1A12);
                    mBloom.setAlpha(Math.round(255 * Math.min(1f, a)));
                    c.drawPoints(mPts[b], 0, mCnt[b] * 2, mBloom);
                }
            }
        }
        for (int b = 0; b < NB; b++) {
            if (mCnt[b] == 0) continue;
            float l = (b + 0.5f) / NB;
            mCore.setColor(mCoreCol[b]);
            mCore.setStrokeWidth(r * (1.7f + 0.5f * l));
            mCore.setAlpha(Math.round(255 * Math.min(1f, alpha * (0.45f + 0.55f * l))));
            c.drawPoints(mPts[b], 0, mCnt[b] * 2, mCore);
        }
    }

    /** LED persistence: fast to light, slower to fade (phosphor-like). */
    static float follow(float cur, float target, float dt) {
        float k = target > cur ? 1f - (float) Math.exp(-38f * dt) : 1f - (float) Math.exp(-7.5f * dt);
        return cur + (target - cur) * k;
    }

    /** Cheap per-diode hash 0..1 (twinkles). */
    static float hash(int i, int slot) {
        int h = i * 374761393 + slot * 668265263;
        h = (h ^ (h >>> 13)) * 1274126177;
        h ^= h >>> 16;
        return (h & 0xFFFF) / 65535f;
    }

    /** Twinkle: a few random diodes flare softly; t in seconds. */
    static float twinkle(int i, float t, float rate) {
        float ph = t * rate;
        int slot = (int) ph;
        float f = ph - slot;
        float h = hash(i, slot);
        if (h > 0.035f) return 0f;
        return (float) Math.sin(Math.PI * f);
    }
}
