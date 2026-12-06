package com.astra.systemui.motion;

import android.content.Context;
import android.media.AudioFormat;
import android.media.AudioManager;
import android.media.AudioPlaybackConfiguration;
import android.media.AudioRecord;
import android.media.MediaRecorder;
import android.media.audiofx.Visualizer;
import android.os.Handler;
import android.os.HandlerThread;
import android.os.SystemClock;
import android.util.Log;

import java.lang.reflect.Method;
import java.util.List;

/**
 * Live spectrum of what is playing, as {@link #BANDS} log-spaced bands 0..1.
 *
 * One instance per process (navbar, SystemUI). It only captures while a
 * renderer holds it ({@link #acquire()}) AND music is playing, so an idle head
 * unit costs nothing.
 *
 * Sources, tried in this order (the vendor ROM routes music to AudioOut_15
 * while the session-0 visualizer hangs on AudioOut_D, so session 0 alone is
 * silent here):
 *   1. Visualizer on the audio session of the active media player
 *      (AudioPlaybackConfiguration#getSessionId, a system API: both host
 *      processes are platform-signed). Effects attached to a session follow the
 *      track to whatever output thread it is mixed on - that is the fix.
 *   2. Visualizer on session 0 (output mix).
 *   3. Microphone (only where allowed: the cabin hears the speakers).
 * A source that stays silent for SILENT_MS while music plays is dropped.
 *
 * Visualizer delivers at most ~20 captures/s; renderers interpolate with their
 * own 60fps ballistics, so the update rate never shows as steps.
 */
public final class SpectrumEngine {

    public static final int BANDS = 32;
    private static final String TAG = "AstraFx";
    private static final long POLL_MS = 400L;
    private static final long SILENT_MS = 2600L;
    private static final float F_LO = 45f;
    private static final float F_HI = 14000f;

    private static SpectrumEngine sInst;

    public static synchronized SpectrumEngine get(Context ctx) {
        if (sInst == null) sInst = new SpectrumEngine(ctx.getApplicationContext() != null
                ? ctx.getApplicationContext() : ctx);
        return sInst;
    }

    private final Context mCtx;
    private final AudioManager mAm;
    private final Handler mBg;
    private final float[] mBands = new float[BANDS];
    private final Object mLock = new Object();
    private volatile long mStamp;          // uptime of the last capture
    private volatile long mLastSound;      // uptime of the last non-silent capture
    private volatile boolean mMusic;       // isMusicActive, refreshed by the poll
    private int mUsers;
    private boolean mPolling;
    private boolean mAllowMic;

    private Visualizer mVis;
    private int mVisSession = Integer.MIN_VALUE;
    private long mSourceSince;
    private int mFailedSession = Integer.MIN_VALUE;
    private boolean mSession0Failed;
    private Thread mMicThread;
    private volatile boolean mMicRun;
    private volatile String mSource = "idle";
    private float mAgc = 0.02f;
    private int mLoggedCfg;

    private SpectrumEngine(Context ctx) {
        mCtx = ctx;
        mAm = (AudioManager) ctx.getSystemService(Context.AUDIO_SERVICE);
        HandlerThread t = new HandlerThread("astra-spectrum");
        t.start();
        mBg = new Handler(t.getLooper());
    }

    /** Microphone as last resort; only one process should do this. */
    public void setAllowMic(boolean allow) {
        mAllowMic = allow;
    }

    public void acquire() {
        mBg.post(new Runnable() {
            @Override
            public void run() {
                mUsers++;
                if (!mPolling) {
                    mPolling = true;
                    mBg.post(mPoll);
                }
            }
        });
    }

    public void release() {
        mBg.post(new Runnable() {
            @Override
            public void run() {
                if (mUsers > 0) mUsers--;
            }
        });
    }

    /** True while music plays (or the demo is on): renderers animate only then. */
    public boolean isActive() {
        return mMusic || FxSettings.demo();
    }

    public String source() {
        return mSource;
    }

    /**
     * Copy the latest bands into dst; returns age of the data in ms.
     * In demo mode a synthetic, music-like spectrum is generated instead.
     */
    public long read(float[] dst) {
        if (FxSettings.demo() && !mMusic) {
            demo(dst);
            return 0L;
        }
        synchronized (mLock) {
            System.arraycopy(mBands, 0, dst, 0, BANDS);
        }
        long age = SystemClock.uptimeMillis() - mStamp;
        if (age > 400L) {
            for (int i = 0; i < BANDS; i++) dst[i] = 0f;
        }
        return age;
    }

    /* ------------------------------------------------------------------ poll */

    private final Runnable mPoll = new Runnable() {
        @Override
        public void run() {
            try {
                pollOnce();
            } catch (Throwable t) {
                Log.w(TAG, "poll: " + t);
            }
            // Every create/destroy of a Visualizer can crash the host on this ROM
            // (native mutex race), so the source is kept through short idle spells
            // and only let go after a minute without any user.
            long now = SystemClock.uptimeMillis();
            if (mUsers > 0) mLastUser = now;
            if (mUsers > 0 || now - mLastUser < 60_000L) {
                mBg.postDelayed(this, mUsers > 0 ? POLL_MS : 2000L);
            } else {
                stopAll();
                mPolling = false;
            }
        }
    };

    private long mLastUser;

    private void pollOnce() {
        boolean music = mAm != null && mAm.isMusicActive();
        mMusic = music;
        if (!music || mUsers <= 0) {
            // paused: keep the source as it is (no churn); the mic is the exception
            if (mMicThread != null) stopAll();
            return;
        }
        long now = SystemClock.uptimeMillis();
        int session = activeSession();

        // the player changed: move the visualizer to its session
        if (session > 0 && session != mVisSession && session != mFailedSession) {
            stopAll();
            if (startVisualizer(session)) return;
            mFailedSession = session;
        }
        boolean live = mVis != null || mMicThread != null;
        boolean silent = live && now - mSourceSince > SILENT_MS && now - mLastSound > SILENT_MS;
        if (silent) {
            Log.i(TAG, "source " + mSource + " silent -> next");
            if (mVisSession > 0) mFailedSession = mVisSession;
            else if (mVisSession == 0) mSession0Failed = true;
            boolean wasMic = mMicThread != null;
            stopAll();
            if (wasMic) {
                // nothing works right now; retry the chain in a while
                mFailedSession = Integer.MIN_VALUE;
                mSession0Failed = false;
                mSourceSince = now + 60_000L;   // e.g. radio: audio outside Android
                return;
            }
            live = false;
        }
        if (live || now < mSourceSince) return;
        if (session > 0 && session != mFailedSession && startVisualizer(session)) return;
        if (!mSession0Failed && startVisualizer(0)) return;
        mSession0Failed = true;
        if (mAllowMic && mAm.getMode() == AudioManager.MODE_NORMAL) startMic();
    }

    /**
     * Session id of the playing media track, or -1.
     *
     * Android 11+ has AudioPlaybackConfiguration#getSessionId; this unit runs
     * Android 10, where the only place the session shows is audioflinger's own
     * track table. Both host processes are platform apps with DUMP, so the
     * table is read with an async binder dump (never per frame: only while no
     * source is live, at most every 1.5s).
     */
    private int activeSession() {
        try {
            List<AudioPlaybackConfiguration> cfgs = mAm.getActivePlaybackConfigurations();
            Method sid = AudioPlaybackConfiguration.class.getDeclaredMethod("getSessionId");
            Method state = AudioPlaybackConfiguration.class.getDeclaredMethod("getPlayerState");
            for (AudioPlaybackConfiguration c : cfgs) {
                if ((Integer) state.invoke(c) != 2) continue;
                int s = (Integer) sid.invoke(c);
                if (s > 0) return s;
            }
        } catch (Throwable ignored) {
            // Android 10: no getSessionId
        }
        long now = SystemClock.uptimeMillis();
        if (now - mDumpAt < 1500L) return mDumpSession;
        mDumpAt = now;
        mDumpSession = sessionFromFlinger();
        return mDumpSession;
    }

    private long mDumpAt;
    private int mDumpSession = -1;

    private int sessionFromFlinger() {
        android.os.ParcelFileDescriptor[] pipe = null;
        try {
            Class<?> sm = Class.forName("android.os.ServiceManager");
            android.os.IBinder af = (android.os.IBinder) sm.getMethod("getService", String.class)
                    .invoke(null, "media.audio_flinger");
            if (af == null) return -1;
            pipe = android.os.ParcelFileDescriptor.createPipe();
            af.dumpAsync(pipe[1].getFileDescriptor(), new String[0]);
            pipe[1].close();
            pipe[1] = null;
            java.io.BufferedReader in = new java.io.BufferedReader(new java.io.InputStreamReader(
                    new android.os.ParcelFileDescriptor.AutoCloseInputStream(pipe[0])));
            pipe[0] = null;
            String line;
            boolean output = false, table = false;
            int usgCol = -1, best = -1, myPid = android.os.Process.myPid();
            while ((line = in.readLine()) != null) {
                if (line.startsWith("Output thread")) { output = true; table = false; continue; }
                if (line.startsWith("Input thread")) { output = false; table = false; continue; }
                if (!output) continue;
                String t = line.trim();
                if (t.startsWith("Type") && t.contains("Session")) {
                    table = true;
                    String[] h = t.split("\\s+");
                    usgCol = -1;
                    for (int i = 0; i < h.length; i++) if ("Usg".equals(h[i])) usgCol = i;
                    continue;
                }
                if (!table) continue;
                if (t.isEmpty() || t.startsWith("0 Effect") || t.startsWith("Local log")) { table = false; continue; }
                String[] tok = t.split("\\s+");
                int yes = -1;
                for (int i = 0; i < Math.min(4, tok.length); i++) if ("yes".equals(tok[i])) { yes = i; break; }
                if (yes < 1 || yes + 2 >= tok.length) continue;
                int pid, session;
                try {
                    pid = Integer.parseInt(tok[yes + 1]);
                    session = Integer.parseInt(tok[yes + 2]);
                } catch (NumberFormatException e) {
                    continue; // a row of another table (patches, effects)
                }
                if (pid == myPid || session <= 0) continue;
                // header has a Type column the row leaves blank for normal tracks
                int usg = -1;
                if (usgCol > 0) {
                    int idx = usgCol - (yes == 1 ? 1 : 0);
                    if (idx < tok.length) {
                        try { usg = Integer.parseInt(tok[idx]); } catch (NumberFormatException ignored) { }
                    }
                }
                if (usg == 1 || usg == 14) { in.close(); return session; }
                if (best < 0) best = session;
            }
            in.close();
            return best;
        } catch (Throwable t) {
            if (mLoggedCfg++ < 3) Log.w(TAG, "flinger dump: " + t);
            return -1;
        } finally {
            if (pipe != null) {
                for (android.os.ParcelFileDescriptor p : pipe) {
                    if (p != null) try { p.close(); } catch (Throwable ignored) { }
                }
            }
        }
    }

    /* ------------------------------------------------------------ visualizer */

    /** Disabled visualizers, kept so nothing ever releases them (see stopAll). */
    private static final java.util.ArrayList<Visualizer> PARKED = new java.util.ArrayList<>();
    private static final java.util.ArrayList<Integer> PARKED_SESSION = new java.util.ArrayList<>();
    /** After this many parked ones only the output mix is used: no more churn. */
    private static final int MAX_PARKED = 12;

    private boolean startVisualizer(int session) {
        if (session != 0) {
            synchronized (PARKED) {
                if (PARKED.size() >= MAX_PARKED) return false;
            }
        }
        Visualizer v = null;
        try {
            // the same session parked before (the output mix, a player that came back): reuse it
            synchronized (PARKED) {
                int i = PARKED_SESSION.indexOf(session);
                if (i >= 0) {
                    v = PARKED.remove(i);
                    PARKED_SESSION.remove(i);
                }
            }
            if (v == null) v = new Visualizer(session);
            v.setEnabled(false);
            v.setCaptureSize(1024);
            try {
                v.setScalingMode(Visualizer.SCALING_MODE_AS_PLAYED);
            } catch (Throwable ignored) {
                // older effect: normalized only
            }
            final int rate = v.getSamplingRate(); // mHz
            v.setDataCaptureListener(new Visualizer.OnDataCaptureListener() {
                @Override
                public void onWaveFormDataCapture(Visualizer vis, byte[] w, int r) {
                }

                @Override
                public void onFftDataCapture(Visualizer vis, byte[] fft, int r) {
                    onFft(fft, r > 0 ? r : rate);
                }
            }, Visualizer.getMaxCaptureRate(), false, true);
            v.setEnabled(true);
            mVis = v;
            mVisSession = session;
            mSourceSince = SystemClock.uptimeMillis();
            mSource = session == 0 ? "mix" : "session:" + session;
            Log.i(TAG, "visualizer on " + mSource);
            return true;
        } catch (Throwable t) {
            Log.w(TAG, "visualizer " + session + " failed: " + t);
            // a dead one is parked too, never left to the finalizer (it would release it)
            if (v != null) synchronized (PARKED) {
                PARKED.add(v);
                PARKED_SESSION.add(Integer.MIN_VALUE);
            }
            return false;
        }
    }

    private final float[] mMag = new float[512];

    private void onFft(byte[] fft, int rateMilliHz) {
        int n = fft.length / 2;
        if (n < 8) return;
        // bins: [0]=DC re, [1]=nyquist re, then (re,im) pairs
        mMag[0] = Math.abs(fft[0]);
        for (int k = 1; k < n && k < mMag.length; k++) {
            float re = fft[2 * k];
            float im = fft[2 * k + 1];
            mMag[k] = (float) Math.sqrt(re * re + im * im);
        }
        float binHz = (rateMilliHz / 1000f) / (n * 2f);
        publish(mMag, Math.min(n, mMag.length), binHz, 1f / 128f);
    }

    /* ----------------------------------------------------------------- mic */

    private void startMic() {
        if (mMicThread != null) return;
        mMicRun = true;
        mMicThread = new Thread(new Runnable() {
            @Override
            public void run() {
                micLoop();
            }
        }, "astra-spectrum-mic");
        mMicThread.setDaemon(true);
        mMicThread.start();
        mSourceSince = SystemClock.uptimeMillis();
        mSource = "mic";
        Log.i(TAG, "spectrum from microphone");
    }

    private void micLoop() {
        final int rate = 44100;
        final int n = 1024;
        AudioRecord rec = null;
        try {
            int min = AudioRecord.getMinBufferSize(rate, AudioFormat.CHANNEL_IN_MONO,
                    AudioFormat.ENCODING_PCM_16BIT);
            rec = new AudioRecord(MediaRecorder.AudioSource.MIC, rate, AudioFormat.CHANNEL_IN_MONO,
                    AudioFormat.ENCODING_PCM_16BIT, Math.max(min, n * 8));
            if (rec.getState() != AudioRecord.STATE_INITIALIZED) throw new IllegalStateException("init");
            rec.startRecording();
            short[] buf = new short[n];
            float[] re = new float[n];
            float[] im = new float[n];
            float[] mag = new float[n / 2];
            float[] win = new float[n];
            for (int i = 0; i < n; i++) win[i] = 0.5f - 0.5f * (float) Math.cos(2 * Math.PI * i / (n - 1));
            int fill = 0;
            short[] hop = new short[n / 2];
            while (mMicRun) {
                int r = rec.read(hop, 0, hop.length);
                if (r <= 0) {
                    if (r < 0) break;
                    continue;
                }
                // 50% overlap: ~86 spectra/s at 44.1kHz
                System.arraycopy(buf, r, buf, 0, n - r);
                System.arraycopy(hop, 0, buf, n - r, r);
                fill = Math.min(n, fill + r);
                if (fill < n) continue;
                for (int i = 0; i < n; i++) {
                    re[i] = buf[i] / 32768f * win[i];
                    im[i] = 0f;
                }
                fft(re, im);
                for (int k = 0; k < n / 2; k++) {
                    mag[k] = (float) Math.sqrt(re[k] * re[k] + im[k] * im[k]);
                }
                publish(mag, n / 2, rate / (float) n, 1f / 24f);
            }
        } catch (Throwable t) {
            Log.w(TAG, "mic failed: " + t);
        } finally {
            if (rec != null) {
                try {
                    rec.stop();
                } catch (Throwable ignored) {
                    // not started
                }
                rec.release();
            }
        }
    }

    /** In-place radix-2 FFT. */
    private static void fft(float[] re, float[] im) {
        int n = re.length;
        for (int i = 1, j = 0; i < n; i++) {
            int bit = n >> 1;
            for (; (j & bit) != 0; bit >>= 1) j ^= bit;
            j ^= bit;
            if (i < j) {
                float t = re[i]; re[i] = re[j]; re[j] = t;
                t = im[i]; im[i] = im[j]; im[j] = t;
            }
        }
        for (int len = 2; len <= n; len <<= 1) {
            double ang = -2 * Math.PI / len;
            float wr = (float) Math.cos(ang), wi = (float) Math.sin(ang);
            for (int i = 0; i < n; i += len) {
                float cr = 1f, ci = 0f;
                for (int k = 0; k < len / 2; k++) {
                    int a = i + k, b = i + k + len / 2;
                    float xr = re[b] * cr - im[b] * ci;
                    float xi = re[b] * ci + im[b] * cr;
                    re[b] = re[a] - xr; im[b] = im[a] - xi;
                    re[a] += xr; im[a] += xi;
                    float t = cr * wr - ci * wi;
                    ci = cr * wi + ci * wr;
                    cr = t;
                }
            }
        }
    }

    /* ------------------------------------------------------------ banding */

    private final float[] mTmp = new float[BANDS];

    /** Magnitudes -> log bands -> dB -> auto-gain -> 0..1, then publish. */
    private void publish(float[] mag, int bins, float binHz, float scale) {
        float peak = 0f;
        for (int b = 0; b < BANDS; b++) {
            float f0 = (float) (F_LO * Math.pow(F_HI / F_LO, b / (double) BANDS));
            float f1 = (float) (F_LO * Math.pow(F_HI / F_LO, (b + 1) / (double) BANDS));
            int k0 = Math.max(1, (int) (f0 / binHz));
            int k1 = Math.max(k0 + 1, (int) Math.ceil(f1 / binHz));
            if (k1 > bins) k1 = bins;
            float m = 0f;
            for (int k = k0; k < k1; k++) if (mag[k] > m) m = mag[k];
            // music falls off ~3dB/oct: tilt the highs up so the right side lives
            float tilt = 1f + 1.6f * (b / (float) BANDS);
            float v = m * scale * tilt;
            float db = 20f * (float) Math.log10(v + 1e-4f);   // -80..0
            float lin = (db + 52f) / 52f;                     // -52dB floor
            if (lin < 0f) lin = 0f;
            mTmp[b] = lin;
            if (lin > peak) peak = lin;
        }
        // auto-gain: normalize against a slow peak so quiet tracks still dance
        if (peak > mAgc) mAgc += (peak - mAgc) * 0.5f;
        else mAgc += (peak - mAgc) * 0.004f;
        float g = 1f / Math.max(0.35f, mAgc);
        boolean sound = peak > 0.08f;
        synchronized (mLock) {
            for (int b = 0; b < BANDS; b++) {
                float v = mTmp[b] * g;
                mBands[b] = v > 1f ? 1f : v;
            }
        }
        long now = SystemClock.uptimeMillis();
        mStamp = now;
        if (sound) mLastSound = now;
    }

    private int mParkSession;

    private void stopAll() {
        mParkSession = mVisSession;
        Visualizer v = mVis;
        mVis = null;
        mVisSession = Integer.MIN_VALUE;
        if (v != null) {
            // Order matters on Android 10: a release while the native capture thread
            // still runs can lock a mutex the dying effect already destroyed
            // (SIGABRT "pthread_mutex_lock called on a destroyed mutex", which took
            // the bar and SystemUI down). Stop the capture thread first.
            try {
                v.setDataCaptureListener(null, 0, false, false);
            } catch (Throwable ignored) {
                // effect already gone
            }
            try {
                if (v.getEnabled()) v.setEnabled(false);
            } catch (Throwable ignored) {
                // released
            }
            // Never release(): on this ROM a release after the player's session has
            // ended locks a mutex audioflinger already destroyed (SIGABRT in
            // astra-spectrum, tombstones 07-09 of 2026-12-06, in both the bar and
            // SystemUI). A disabled Visualizer without a listener runs no capture
            // thread; it is parked for good so the finalizer never releases it either.
            synchronized (PARKED) {
                PARKED.add(v);
                PARKED_SESSION.add(mParkSession);
            }
        }
        mMicRun = false;
        mMicThread = null;
        mSource = "idle";
    }

    /* ---------------------------------------------------------------- demo */

    private static void demo(float[] dst) {
        float t = SystemClock.uptimeMillis() / 1000f;
        float beat = t * 124f / 60f;
        float frac = beat - (float) Math.floor(beat);
        float kick = (float) Math.exp(-frac * 5f);
        float off = (float) Math.exp(-((beat + 0.5f) % 1f) * 9f);
        for (int b = 0; b < BANDS; b++) {
            float u = b / (float) (BANDS - 1);
            float bass = kick * (float) Math.exp(-u * 7f);
            float mid = 0.45f + 0.25f * (float) Math.sin(t * 2.1f + u * 9f)
                    + 0.15f * (float) Math.sin(t * 5.3f - u * 17f);
            float hat = off * u * u * 0.8f;
            float v = 0.9f * bass + mid * (0.55f - 0.25f * u) + hat;
            dst[b] = v < 0f ? 0f : (v > 1f ? 1f : v);
        }
    }
}
