package com.astra.quickcontroller;

import android.app.Activity;
import android.content.Context;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.provider.Settings;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.widget.Button;
import android.widget.CheckBox;
import android.widget.CompoundButton;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.SeekBar;
import android.widget.Switch;
import android.widget.TextView;

import java.util.ArrayList;
import java.util.List;

/** Instellingen van de bal (Nederlands, zoals Astra Herstel). Alles werkt direct. */
public class SettingsActivity extends Activity {

    private SharedPreferences mPrefs;
    private LinearLayout mActionsBox;
    private TextView mStatus;
    private float mDp;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        mPrefs = Qc.prefs(this);
        mDp = getResources().getDisplayMetrics().density;
        BallService.start(this);

        ScrollView sv = new ScrollView(this);
        sv.setBackgroundColor(0xFF000000);
        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        int p = dp(20);
        root.setPadding(p, p, p, p);
        sv.addView(root);

        TextView title = text("Astra QuickController", 24, 0xFFFFFFFF);
        root.addView(title);
        TextView sub = text("De zwevende bal: altijd aan, verplaatsbaar, met je eigen knoppen.", 14, 0xFF9A9AA2);
        sub.setPadding(0, dp(4), 0, dp(12));
        root.addView(sub);

        mStatus = text("", 13, 0xFFFF1A12);
        root.addView(mStatus);
        Button grant = button("Rechten instellen (root)");
        grant.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                final Button btn = (Button) v;
                btn.setEnabled(false);
                new Thread(new Runnable() {
                    @Override
                    public void run() {
                        final boolean ok = Root.grantAll(getPackageName());
                        runOnUiThread(new Runnable() {
                            @Override
                            public void run() {
                                btn.setEnabled(true);
                                BallService.start(SettingsActivity.this);
                                refreshStatus();
                                if (!ok) mStatus.setText(mStatus.getText() + "\nRoot geweigerd: geef root in Magisk.");
                            }
                        });
                    }
                }).start();
            }
        });
        root.addView(grant);

        section(root, "Bal");
        sw(root, "Bal tonen", Qc.K_ON, true);
        sw(root, "Positie vastzetten", Qc.K_LOCK, false);
        sw(root, "Reageert op muziek", Qc.K_MUSIC, true);
        seek(root, "Grootte", Qc.K_SIZE, 46, 36, 72, " dp");
        seek(root, "Zichtbaarheid in rust", Qc.K_IDLE_ALPHA, 85, 25, 100, "%");
        Button reset = button("Positie herstellen (rechts, midden)");
        reset.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                mPrefs.edit().putInt(Qc.K_SIDE, 1).putFloat(Qc.K_Y, 0.5f).apply();
            }
        });
        root.addView(reset);

        section(root, "Knoppen (aanvinken en volgorde)");
        mActionsBox = new LinearLayout(this);
        mActionsBox.setOrientation(LinearLayout.VERTICAL);
        root.addView(mActionsBox);
        buildActions();

        TextView hint = text("Tip: houd volume of helderheid ingedrukt om door te lopen. "
                + "De bal sleep je naar een kant; hij klikt vast aan de rand.", 13, 0xFF6E6E76);
        hint.setPadding(0, dp(16), 0, 0);
        root.addView(hint);
        setContentView(sv);
    }

    @Override
    protected void onResume() {
        super.onResume();
        refreshStatus();
    }

    private void refreshStatus() {
        List<String> missing = new ArrayList<>();
        if (!Settings.canDrawOverlays(this)) missing.add("over andere apps tekenen");
        if (!Settings.System.canWrite(this)) missing.add("helderheid wijzigen");
        if (QcAccessibility.sInstance == null) missing.add("toegankelijkheid (terug/home/recent)");
        if (checkSelfPermission("android.permission.RECORD_AUDIO") != PackageManager.PERMISSION_GRANTED) {
            missing.add("muziek meten");
        }
        if (missing.isEmpty()) {
            mStatus.setTextColor(0xFF7CD992);
            mStatus.setText("Alle rechten in orde.");
        } else {
            mStatus.setTextColor(0xFFFF1A12);
            mStatus.setText("Ontbreekt: " + join(missing) + ".");
        }
    }

    private static String join(List<String> l) {
        StringBuilder b = new StringBuilder();
        for (int i = 0; i < l.size(); i++) {
            if (i > 0) b.append(", ");
            b.append(l.get(i));
        }
        return b.toString();
    }

    /* ----------------------------------------------------------- actions */

    private void buildActions() {
        mActionsBox.removeAllViews();
        final List<String> on = Qc.actions(this);
        List<String> rows = new ArrayList<>(on);
        for (String a : Qc.ALL) if (!rows.contains(a)) rows.add(a);
        for (final String a : rows) {
            LinearLayout row = new LinearLayout(this);
            row.setOrientation(LinearLayout.HORIZONTAL);
            row.setGravity(Gravity.CENTER_VERTICAL);
            row.setPadding(0, dp(2), 0, dp(2));

            IconView icon = new IconView(this, a);
            row.addView(icon, new LinearLayout.LayoutParams(dp(40), dp(40)));

            CheckBox cb = new CheckBox(this);
            cb.setText(Qc.label(a));
            cb.setTextColor(0xFFFFFFFF);
            cb.setTextSize(16);
            cb.setChecked(on.contains(a));
            cb.setOnCheckedChangeListener(new CompoundButton.OnCheckedChangeListener() {
                @Override
                public void onCheckedChanged(CompoundButton b, boolean checked) {
                    List<String> l = Qc.actions(SettingsActivity.this);
                    if (checked && !l.contains(a)) l.add(a);
                    if (!checked) l.remove(a);
                    Qc.setActions(SettingsActivity.this, l);
                    buildActions();
                }
            });
            row.addView(cb, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));

            if (on.contains(a)) {
                row.addView(arrow("▲", a, -1));
                row.addView(arrow("▼", a, 1));
            }
            mActionsBox.addView(row);
        }
    }

    private View arrow(String t, final String a, final int dir) {
        Button b = new Button(this);
        b.setText(t);
        b.setTextColor(0xFFFFFFFF);
        b.setBackground(round(0xFF1A1A1F));
        b.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                List<String> l = Qc.actions(SettingsActivity.this);
                int i = l.indexOf(a), j = i + dir;
                if (i < 0 || j < 0 || j >= l.size()) return;
                l.set(i, l.get(j));
                l.set(j, a);
                Qc.setActions(SettingsActivity.this, l);
                buildActions();
            }
        });
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(dp(48), dp(40));
        lp.leftMargin = dp(6);
        b.setLayoutParams(lp);
        return b;
    }

    /** The action icon on a small white disc, as the ball's menu shows it. */
    private static final class IconView extends View {
        private final String mA;
        private final Paint mDisc = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint mS = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint mF = new Paint(Paint.ANTI_ALIAS_FLAG);

        IconView(Context c, String a) {
            super(c);
            mA = a;
            mDisc.setColor(0xFF0B0B0F);
            mS.setStyle(Paint.Style.STROKE);
            mS.setStrokeCap(Paint.Cap.ROUND);
            mS.setStrokeJoin(Paint.Join.ROUND);
            mS.setColor(0xFFF4F4F6);
            mF.setColor(0xFFF4F4F6);
        }

        @Override
        protected void onDraw(Canvas c) {
            float r = Math.min(getWidth(), getHeight()) / 2f - 2f;
            c.drawCircle(getWidth() / 2f, getHeight() / 2f, r, mDisc);
            Icons.draw(c, mA, getWidth() / 2f, getHeight() / 2f, r * 1.05f, mS, mF);
        }
    }

    /* ------------------------------------------------------------ widgets */

    private int dp(float v) {
        return Math.round(v * mDp);
    }

    private TextView text(String s, float sp, int color) {
        TextView t = new TextView(this);
        t.setText(s);
        t.setTextSize(sp);
        t.setTextColor(color);
        try {
            int fid = getResources().getIdentifier("google_sans_medium", "font", getPackageName());
            if (fid != 0) t.setTypeface(getResources().getFont(fid));
        } catch (Throwable ignored) {}
        return t;
    }

    private void section(LinearLayout root, String s) {
        TextView t = text(s, 13, 0xFFFF1A12);
        t.setAllCaps(true);
        t.setPadding(0, dp(22), 0, dp(6));
        root.addView(t);
    }

    private GradientDrawable round(int color) {
        GradientDrawable g = new GradientDrawable();
        g.setColor(color);
        g.setCornerRadius(dp(12));
        return g;
    }

    private Button button(String s) {
        Button b = new Button(this);
        b.setText(s);
        b.setAllCaps(false);
        b.setTextColor(0xFF000000);
        b.setBackground(round(0xFFFFFFFF));
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, dp(48));
        lp.topMargin = dp(10);
        b.setLayoutParams(lp);
        return b;
    }

    private void sw(LinearLayout root, String label, final String key, boolean def) {
        Switch s = new Switch(this);
        s.setText(label);
        s.setTextColor(0xFFFFFFFF);
        s.setTextSize(16);
        s.setChecked(mPrefs.getBoolean(key, def));
        s.setPadding(0, dp(10), 0, dp(10));
        s.setOnCheckedChangeListener(new CompoundButton.OnCheckedChangeListener() {
            @Override
            public void onCheckedChanged(CompoundButton b, boolean c) {
                mPrefs.edit().putBoolean(key, c).apply();
            }
        });
        root.addView(s);
    }

    private void seek(LinearLayout root, final String label, final String key, int def,
                      final int min, int max, final String unit) {
        final TextView t = text("", 16, 0xFFFFFFFF);
        t.setPadding(0, dp(10), 0, 0);
        int v = mPrefs.getInt(key, def);
        t.setText(label + ": " + v + unit);
        SeekBar sb = new SeekBar(this);
        sb.setMax(max - min);
        sb.setProgress(v - min);
        sb.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener() {
            @Override
            public void onProgressChanged(SeekBar s, int prog, boolean user) {
                t.setText(label + ": " + (prog + min) + unit);
                if (user) mPrefs.edit().putInt(key, prog + min).apply();
            }

            @Override
            public void onStartTrackingTouch(SeekBar s) {
            }

            @Override
            public void onStopTrackingTouch(SeekBar s) {
            }
        });
        root.addView(t);
        root.addView(sb);
    }
}
