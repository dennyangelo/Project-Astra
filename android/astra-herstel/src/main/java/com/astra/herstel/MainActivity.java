package com.astra.herstel;

import android.app.Activity;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.RadioButton;
import android.widget.RadioGroup;
import android.widget.ScrollView;
import android.widget.Switch;
import android.widget.TextView;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.List;

/**
 * One button that puts the unit back the way it was set up: bar heights,
 * bottom bar app, overlays, LSPosed module, fullscreen, USB host, settings.
 * All the work is done by assets/herstel.sh as root; this screen only shows it.
 *
 * Before any of that, GitHub is asked whether this is the newest build
 * ([HerstelUpdate]), and the repairs are held back until it is: a unit repaired
 * by an old build is repaired by old rules. The gate is the card at the top;
 * only an install that cannot happen (another key, no root, no network) offers
 * a way past it, and only after it was tried.
 */
public class MainActivity extends Activity {

    private static final int RED = 0xFFFF1A1A;
    private static final int GREEN = 0xFF2ECC71;
    private static final int AMBER = 0xFFFFB020;
    private static final int BG = 0xFF0B0B0D;
    private static final int CARD = 0xFF17171A;
    private static final int DIM = 0xFF9A9AA0;
    /** The three right-edge radio buttons' ids: RIGHT_ID + 0, 1, 2 (their setting value). */
    private static final int RIGHT_ID = 1000;

    private final Handler ui = new Handler(Looper.getMainLooper());
    private LinearLayout body;
    private LinearLayout gate;
    private TextView gateTitle;
    private TextView gateBody;
    private TextView gateStatus;
    private Button gateAction;
    private Button gateRetry;
    private Button gateFresh;
    private Button gateWeb;
    private Button gateSkip;
    private TextView skipNote;
    private LinearLayout statusList;
    private TextView headline;
    private Button fixBtn;
    private Button rebootBtn;
    private TextView logView;
    private Switch leftSwitch;
    private RadioGroup rightGroup;
    private boolean busy;
    private boolean loadingGestures;
    /** The repairs were checked once the gate let the app through. */
    private boolean checkedRepairs;
    /** A build the driver went past on purpose: the gate stays away for it. */
    private long skippedBuild = -1L;
    /**
     * Whether they went past the gate at all. Apart from [skippedBuild] because
     * -1 is also the build when GitHub could not be asked: a driver who skips
     * without a connection has still skipped, and is not asked again.
     */
    private boolean skippedGate;
    /** What the install script wrote last time ("FAILED" and why), shown at the gate. */
    private String lastInstall = "";
    private HerstelUpdate.Listener updater;
    private HerstelUpdate.State updateState = HerstelUpdate.State.IDLE;
    /** The updater's detail for that state ("android", "allow", "uninstall", "fresh", ""). */
    private String updateDetail = "";

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().setStatusBarColor(BG);
        getWindow().setNavigationBarColor(BG);

        ScrollView scroll = new ScrollView(this);
        scroll.setBackgroundColor(BG);
        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        int pad = dp(24);
        root.setPadding(pad, pad, pad, pad);
        scroll.addView(root);

        TextView title = text("Astra Herstel", 30, Color.WHITE, true);
        root.addView(title);
        TextView sub = text("Zet alles terug na een USB project.zip of een flash: balken, "
                + "onderbalk-app, rood thema, fullscreen, USB-poort en de balk-module.", 15, DIM, false);
        sub.setPadding(0, dp(6), 0, dp(18));
        root.addView(sub);

        // The gate: what stands between this unit and a repair is the update.
        gate = card();
        gateTitle = text("Controleren op updates…", 20, Color.WHITE, true);
        gate.addView(gateTitle);
        gateBody = text("", 15, DIM, false);
        gateBody.setPadding(0, dp(8), 0, 0);
        gate.addView(gateBody);
        gateStatus = text("", 14, AMBER, false);
        gateStatus.setPadding(0, dp(10), 0, 0);
        gateStatus.setVisibility(View.GONE);
        gate.addView(gateStatus);
        gateAction = button("Bijwerken", RED);
        gateAction.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                if (updateState == HerstelUpdate.State.READY) HerstelUpdate.install(MainActivity.this);
                else HerstelUpdate.update(MainActivity.this);
            }
        });
        gate.addView(gateAction, buttonLp());
        gateRetry = button("Opnieuw controleren", 0xFF2A2A30);
        gateRetry.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                HerstelUpdate.check(MainActivity.this);
            }
        });
        gate.addView(gateRetry, buttonLp());
        gateFresh = button("Verwijderen en opnieuw installeren", RED);
        gateFresh.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                HerstelUpdate.uninstallAndInstall(MainActivity.this);
            }
        });
        gate.addView(gateFresh, buttonLp());
        gateWeb = button("Downloadpagina openen", 0xFF2A2A30);
        gateWeb.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                HerstelUpdate.openDownloadPage(MainActivity.this);
            }
        });
        gate.addView(gateWeb, buttonLp());
        gateSkip = button("Toch doorgaan", 0xFF2A2A30);
        gateSkip.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                skippedGate = true;
                skippedBuild = HerstelUpdate.latestBuild();
                render(updateState, HerstelUpdate.latestName(), 0, "");
            }
        });
        gate.addView(gateSkip, buttonLp());
        root.addView(gate);

        // Everything below the gate: the repairs themselves, drawn but out of reach.
        body = new LinearLayout(this);
        body.setOrientation(LinearLayout.VERTICAL);
        root.addView(body);
        skipNote = text("", 14, AMBER, false);
        skipNote.setPadding(0, 0, 0, dp(14));
        skipNote.setVisibility(View.GONE);
        body.addView(skipNote);

        LinearLayout card = card();
        headline = text("Controleren…", 18, Color.WHITE, true);
        card.addView(headline);
        statusList = new LinearLayout(this);
        statusList.setOrientation(LinearLayout.VERTICAL);
        statusList.setPadding(0, dp(10), 0, 0);
        card.addView(statusList);
        body.addView(card);

        fixBtn = button("Alles herstellen", RED);
        fixBtn.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                run("fix");
            }
        });
        body.addView(fixBtn, buttonLp());

        rebootBtn = button("Opnieuw opstarten (nodig)", 0xFF2A2A30);
        rebootBtn.setVisibility(View.GONE);
        rebootBtn.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                rebootBtn.setText("Herstarten…");
                new Thread(new Runnable() {
                    @Override
                    public void run() {
                        su("sync; svc power reboot || reboot");
                    }
                }).start();
            }
        });
        body.addView(rebootBtn, buttonLp());

        Button refresh = button("Opnieuw controleren", 0xFF2A2A30);
        refresh.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                // The repairs again, and a reboot button already on screen stays on screen.
                runCheckKeepReboot();
            }
        });
        body.addView(refresh, buttonLp());

        // ---- gestures ----
        LinearLayout g = card();
        g.addView(text("Swipe vanaf de rand (zoals Pixel)", 18, Color.WHITE, true));
        leftSwitch = new Switch(this);
        leftSwitch.setText("Swipe-gebaren aan  (links = terug)");
        leftSwitch.setTextColor(Color.WHITE);
        leftSwitch.setTextSize(16);
        leftSwitch.setPadding(0, dp(12), 0, dp(6));
        g.addView(leftSwitch);
        TextView rl = text("Rechterrand:", 15, DIM, false);
        rl.setPadding(0, dp(8), 0, 0);
        g.addView(rl);
        rightGroup = new RadioGroup(this);
        rightGroup.setOrientation(RadioGroup.HORIZONTAL);
        String[] labels = {"Vooruit", "Terug (Pixel)", "Uit"};
        for (int i = 0; i < 3; i++) {
            RadioButton rb = new RadioButton(this);
            rb.setId(RIGHT_ID + i);
            rb.setText(labels[i]);
            rb.setTextColor(Color.WHITE);
            rb.setTextSize(15);
            rb.setPadding(0, 0, dp(18), 0);
            rightGroup.addView(rb);
        }
        g.addView(rightGroup);
        LinearLayout.LayoutParams glp = new LinearLayout.LayoutParams(-1, -2);
        glp.topMargin = dp(18);
        body.addView(g, glp);

        leftSwitch.setOnCheckedChangeListener(new android.widget.CompoundButton.OnCheckedChangeListener() {
            @Override
            public void onCheckedChanged(android.widget.CompoundButton c, boolean on) {
                if (!loadingGestures) setGlobal("astra_edge_back", on ? 1 : 0);
            }
        });
        rightGroup.setOnCheckedChangeListener(new RadioGroup.OnCheckedChangeListener() {
            @Override
            public void onCheckedChanged(RadioGroup group, int id) {
                // The id is ours (RIGHT_ID + the choice), so the difference is the value
                // to store; a plain comparison on a resource id is what lint warns about.
                int choice = id - RIGHT_ID;
                if (loadingGestures || choice < 0 || choice > 2) return;
                setGlobal("astra_edge_right", choice);
            }
        });

        logView = text("", 12, DIM, false);
        logView.setTypeface(Typeface.MONOSPACE);
        logView.setPadding(0, dp(18), 0, 0);
        body.addView(logView);

        setContentView(scroll);

        // The gate decides when the repairs run; nothing is checked before it.
        lastInstall = HerstelUpdate.installLog(this);
        updater = new HerstelUpdate.Listener() {
            @Override
            public void onState(HerstelUpdate.State state, String version, int percent, String detail) {
                render(state, version, percent, detail);
            }
        };
        HerstelUpdate.watch(updater);
        render(HerstelUpdate.state(), HerstelUpdate.latestName(), 0, "");
    }

    @Override
    protected void onResume() {
        super.onResume();
        // Back from Android's installer (which the driver may have backed out of),
        // from Android's app page, or from a skip: ask GitHub again, so the gate
        // shows where things stand rather than a state left over from before.
        // A root install is left alone: it is already replacing this app.
        boolean rootInstall = updateState == HerstelUpdate.State.WAITING
                || (updateState == HerstelUpdate.State.INSTALLING && updateDetail.isEmpty());
        if (!rootInstall) HerstelUpdate.check(this);
    }

    @Override
    protected void onDestroy() {
        HerstelUpdate.unwatch(updater);
        super.onDestroy();
    }

    // ---------- the gate ----------

    /**
     * Draws the gate, and what it holds back, for the state the updater reports.
     * The repairs only come within reach once the app is the newest build; a way
     * past the gate is offered only for an install that cannot happen.
     */
    private void render(HerstelUpdate.State s, String version, int percent, String detail) {
        updateState = s;
        updateDetail = detail == null ? "" : detail.trim();
        if (s == HerstelUpdate.State.UP_TO_DATE) lastInstall = "";
        String latest = version == null || version.isEmpty() ? "de nieuwste versie" : version;
        String extra = updateDetail;
        // A skip holds for the build it was given for; a newer release asks again.
        // Skipped without an answer from GitHub (no build to pin it to), it holds
        // only while GitHub still cannot be asked: the first answer the app does
        // get asks again, whatever it says.
        long release = HerstelUpdate.latestBuild();
        boolean skipped = skippedGate && (skippedBuild < 0 ? release < 0 : skippedBuild == release);
        String needed = "Versie " + latest + " is uit. Deze app herstelt niets met een oude versie: "
                + "die kent de nieuwste afspraken niet.";

        String title = "";
        String text = "";
        String status = "";
        String action = null;
        String retry = null;
        String fresh = null;
        String web = null;
        String skip = null;
        boolean blocked = true;
        String note = "";

        switch (s) {
            case UP_TO_DATE:
                blocked = false;
                title = "Bijgewerkt";
                break;
            case IDLE:
            case CHECKING:
                title = "Controleren op updates…";
                text = "Er wordt gekeken of dit de nieuwste versie van Astra Herstel is. "
                        + "Het herstel begint zodra dat zeker is.";
                retry = "Opnieuw controleren";
                blocked = !skipped;
                note = skipped ? "Niet gecontroleerd of er een nieuwere versie is." : "";
                break;
            case CHECK_FAILED:
                title = "Geen verbinding";
                text = "GitHub is niet bereikbaar, dus de app weet niet of dit de nieuwste versie is. "
                        + "Met verbinding gaat ze vanzelf verder.";
                retry = "Opnieuw controleren";
                web = "Downloadpagina openen";
                skip = "Toch doorgaan";
                blocked = !skipped;
                note = "Niet gecontroleerd of er een nieuwere versie is.";
                break;
            case AVAILABLE:
                title = "Update nodig";
                text = needed;
                action = "Bijwerken";
                web = "Downloadpagina openen";
                blocked = !skipped;
                note = "Versie " + latest + " is beschikbaar maar niet geïnstalleerd.";
                break;
            case READY:
                title = "Update nodig";
                text = needed;
                status = "De update is gedownload en gecontroleerd.";
                action = "Installeren";
                web = "Downloadpagina openen";
                blocked = !skipped;
                note = "Versie " + latest + " is gedownload maar niet geïnstalleerd.";
                break;
            case DOWNLOADING:
                title = "Update nodig";
                text = needed;
                status = "Downloaden: " + Math.max(0, Math.min(100, percent)) + "%";
                break;
            case INSTALLING:
                title = "Installeren";
                text = "android".equals(extra)
                        ? "Android installeert versie " + latest + ": tik daar op Installeren."
                        : "Versie " + latest + " wordt geïnstalleerd. De app komt terug als de nieuwe versie.";
                // A driver who backs out of Android's installer comes back to this
                // state, which has no other button: a way to ask again belongs here.
                if ("android".equals(extra)) retry = "Opnieuw controleren";
                break;
            case WAITING:
                title = "Installeren";
                text = "De update wordt met root geïnstalleerd. De app sluit nu en start vanzelf "
                        + "opnieuw op als de nieuwe versie.";
                break;
            case DOWNLOAD_FAILED:
                title = "Download mislukt";
                text = "Versie " + latest + " kon niet worden gedownload. Controleer de verbinding.";
                action = "Opnieuw proberen";
                retry = "Opnieuw controleren";
                web = "Downloadpagina openen";
                skip = "Toch doorgaan";
                blocked = !skipped;
                note = "De update is niet gedownload.";
                break;
            case REFUSED:
                title = "Installeren lukte niet";
                text = "Android wil versie " + latest + " niet over deze app heen installeren. "
                        + "Meestal is deze app hier met een andere sleutel ondertekend; verwijderen "
                        + "en opnieuw installeren lost dat op.";
                action = "Opnieuw proberen";
                fresh = "Verwijderen en opnieuw installeren";
                web = "Downloadpagina openen";
                skip = "Toch doorgaan";
                blocked = !skipped;
                note = "De oude versie is niet vervangen.";
                break;
            case NO_ROOT:
                title = "Installeren";
                if ("allow".equals(extra)) {
                    text = "Zet 'Onbekende apps installeren' aan voor Astra Herstel "
                            + "en tik daarna hieronder op Installeren.";
                } else if ("uninstall".equals(extra)) {
                    text = "Verwijder Astra Herstel in de instellingen die nu opengaan en open "
                            + "daarna AstraHerstel.apk uit Download.";
                } else {
                    text = "Android's installatie-programma opent: tik daar op Installeren.";
                }
                action = "Installeren";
                web = "Downloadpagina openen";
                skip = "Toch doorgaan";
                blocked = !skipped;
                note = "De update wacht op de installatie.";
                break;
            default:
                break;
        }

        String log = installNote();
        if (!log.isEmpty()) status = status.isEmpty() ? log : status + "\n" + log;

        gateTitle.setText(title);
        gateBody.setText(text);
        gateBody.setVisibility(text.isEmpty() ? View.GONE : View.VISIBLE);
        gateStatus.setText(status);
        gateStatus.setVisibility(status.isEmpty() ? View.GONE : View.VISIBLE);
        show(gateAction, action);
        show(gateRetry, retry);
        show(gateFresh, fresh);
        show(gateWeb, web);
        show(gateSkip, skip);
        hold(blocked, note);
    }

    /**
     * Shows the gate, or lets the repairs through. The first time it lets them
     * through, they are checked here: nothing has run before, on purpose.
     */
    private void hold(boolean blocked, String note) {
        gate.setVisibility(blocked ? View.VISIBLE : View.GONE);
        body.setVisibility(blocked ? View.GONE : View.VISIBLE);
        skipNote.setText(note);
        skipNote.setVisibility(!blocked && !note.isEmpty() ? View.VISIBLE : View.GONE);
        if (!blocked && !checkedRepairs) {
            checkedRepairs = true;
            loadGestures();
            run("check");
        }
    }

    /** A gate button with this label, or gone when there is no label for it. */
    private static void show(Button b, String label) {
        if (label == null) {
            b.setVisibility(View.GONE);
            return;
        }
        b.setText(label);
        b.setVisibility(View.VISIBLE);
    }

    /** The first line of what the install script wrote last time, or nothing. */
    private String installNote() {
        String log = lastInstall == null ? "" : lastInstall.trim();
        if (log.isEmpty()) return "";
        int end = log.indexOf('\n');
        String first = (end < 0 ? log : log.substring(0, end)).trim();
        return "Vorige installatie: " + first;
    }

    // ---------- work ----------

    private boolean rebootPending;

    private void run(final String mode) {
        if (busy) return;
        busy = true;
        fixBtn.setEnabled(false);
        headline.setText("fix".equals(mode) ? "Herstellen…" : "Controleren…");
        new Thread(new Runnable() {
            @Override
            public void run() {
                String dir = copyAssets();
                final List<String> out = su("sh " + dir + "/herstel.sh " + mode + " " + dir);
                ui.post(new Runnable() {
                    @Override
                    public void run() {
                        busy = false;
                        fixBtn.setEnabled(true);
                        show(mode, out);
                        if ("fix".equals(mode)) {
                            loadGestures();
                            // show the state after the repair
                            ui.postDelayed(new Runnable() {
                                @Override
                                public void run() {
                                    runCheckKeepReboot();
                                }
                            }, 300);
                        }
                    }
                });
            }
        }).start();
    }

    private void runCheckKeepReboot() {
        rebootPending = rebootBtn.getVisibility() == View.VISIBLE;
        run("check");
    }

    private void show(String mode, List<String> out) {
        StringBuilder log = new StringBuilder();
        if (!out.isEmpty() && out.get(0).startsWith("!")) {
            headline.setText("Geen root-toegang");
            headline.setTextColor(RED);
            logView.setText(out.get(0).substring(1)
                    + "\n\nSta root toe voor Astra Herstel in Magisk en probeer opnieuw.");
            return;
        }
        if ("check".equals(mode)) statusList.removeAllViews();
        int bad = 0;
        boolean reboot = false;
        for (String line : out) {
            int i = line.indexOf('|');
            String kind = i > 0 ? line.substring(0, i) : "";
            String msg = i > 0 ? line.substring(i + 1) : line;
            if ("check".equals(mode) && ("OK".equals(kind) || "FOUT".equals(kind))) {
                boolean good = "OK".equals(kind);
                if (!good) bad++;
                statusList.addView(row(good, msg));
            } else if ("REBOOT".equals(kind)) {
                reboot = true;
            } else if (!msg.isEmpty()) {
                log.append(msg).append('\n');
            }
        }
        if ("check".equals(mode)) {
            if (bad == 0) {
                headline.setText("Alles staat goed");
                headline.setTextColor(GREEN);
            } else {
                headline.setText(bad + (bad == 1 ? " ding" : " dingen") + " niet in orde");
                headline.setTextColor(RED);
            }
            if (rebootPending) rebootBtn.setVisibility(View.VISIBLE);
        } else {
            logView.setText(log.toString());
            if (reboot) rebootBtn.setVisibility(View.VISIBLE);
        }
    }

    private void loadGestures() {
        new Thread(new Runnable() {
            @Override
            public void run() {
                final int on = getGlobal("astra_edge_back", 1);
                final int right = getGlobal("astra_edge_right", 0);
                ui.post(new Runnable() {
                    @Override
                    public void run() {
                        loadingGestures = true;
                        leftSwitch.setChecked(on != 0);
                        rightGroup.check(RIGHT_ID + Math.max(0, Math.min(2, right)));
                        loadingGestures = false;
                    }
                });
            }
        }).start();
    }

    private int getGlobal(String key, int def) {
        try {
            return android.provider.Settings.Global.getInt(getContentResolver(), key, def);
        } catch (Throwable t) {
            return def;
        }
    }

    private void setGlobal(final String key, final int value) {
        new Thread(new Runnable() {
            @Override
            public void run() {
                su("settings put global " + key + " " + value);
            }
        }).start();
    }

    /** Copies the script and the bundled APKs to files/, returns that folder. */
    private String copyAssets() {
        File dir = getFilesDir();
        try {
            for (String name : getAssets().list("")) {
                if (!(name.endsWith(".sh") || name.endsWith(".apk"))) continue;
                InputStream in = getAssets().open(name);
                File f = new File(dir, name);
                OutputStream o = new FileOutputStream(f);
                byte[] buf = new byte[65536];
                int n;
                while ((n = in.read(buf)) > 0) o.write(buf, 0, n);
                o.close();
                in.close();
                f.setReadable(true, false);
            }
        } catch (Throwable ignored) {
        }
        return dir.getAbsolutePath();
    }

    /** Runs a command as root; on failure returns a single line starting with '!'. */
    private static List<String> su(String cmd) {
        List<String> lines = new ArrayList<String>();
        try {
            Process p = new ProcessBuilder("su", "-c", cmd).redirectErrorStream(true).start();
            BufferedReader r = new BufferedReader(new InputStreamReader(p.getInputStream()));
            String l;
            while ((l = r.readLine()) != null) lines.add(l);
            int rc = p.waitFor();
            if (rc != 0 && lines.isEmpty()) lines.add("!su gaf code " + rc);
        } catch (Throwable t) {
            lines.clear();
            lines.add("!" + t.getMessage());
        }
        return lines;
    }

    // ---------- views ----------

    private View row(boolean good, String msg) {
        LinearLayout r = new LinearLayout(this);
        r.setOrientation(LinearLayout.HORIZONTAL);
        r.setGravity(Gravity.CENTER_VERTICAL);
        r.setPadding(0, dp(5), 0, dp(5));
        View dot = new View(this);
        GradientDrawable d = new GradientDrawable();
        d.setShape(GradientDrawable.OVAL);
        d.setColor(good ? GREEN : RED);
        dot.setBackground(d);
        LinearLayout.LayoutParams dl = new LinearLayout.LayoutParams(dp(10), dp(10));
        dl.rightMargin = dp(12);
        r.addView(dot, dl);
        r.addView(text(msg, 15, good ? 0xFFDDDDE0 : Color.WHITE, !good));
        return r;
    }

    private LinearLayout card() {
        LinearLayout c = new LinearLayout(this);
        c.setOrientation(LinearLayout.VERTICAL);
        c.setPadding(dp(18), dp(16), dp(18), dp(16));
        GradientDrawable d = new GradientDrawable();
        d.setColor(CARD);
        d.setCornerRadius(dp(18));
        c.setBackground(d);
        return c;
    }

    private Button button(String label, int color) {
        Button btn = new Button(this);
        btn.setText(label);
        btn.setAllCaps(false);
        btn.setTextColor(Color.WHITE);
        btn.setTextSize(17);
        btn.setTypeface(Typeface.DEFAULT_BOLD);
        GradientDrawable d = new GradientDrawable();
        d.setColor(color);
        d.setCornerRadius(dp(28));
        btn.setBackground(d);
        return btn;
    }

    private LinearLayout.LayoutParams buttonLp() {
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(56));
        lp.topMargin = dp(14);
        return lp;
    }

    private TextView text(String s, int sp, int color, boolean bold) {
        TextView t = new TextView(this);
        t.setText(s);
        t.setTextSize(sp);
        t.setTextColor(color);
        if (bold) t.setTypeface(Typeface.DEFAULT_BOLD);
        return t;
    }

    private int dp(int v) {
        return Math.round(v * getResources().getDisplayMetrics().density);
    }
}
