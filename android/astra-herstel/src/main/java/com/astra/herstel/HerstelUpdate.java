package com.astra.herstel;

import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.net.Uri;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.util.Log;

import androidx.core.content.FileProvider;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.HashSet;
import java.util.Set;

/**
 * Keeps Astra Herstel up to date from the GitHub release the launcher and the
 * companion update from: the release's {@code AstraHerstel.apk}, built with the
 * same run number as the other two, so the tag ({@code v1.0.42}) tells the build.
 *
 * Three ways in, tried in this order, so a unit is repaired by the newest build
 * and not by whatever version was copied onto it months ago:
 * <ol>
 *   <li>the root shell: the APK is copied to /data/local/tmp and installed by a
 *       small script that runs detached, because installing over this app ends
 *       this app's own process mid-command;</li>
 *   <li>that script with "fresh": the app is uninstalled first, for the unit
 *       that carries a build signed with another key (an old local APK), which
 *       Android refuses to replace in place;</li>
 *   <li>Android's own installer, when there is no root at all: the driver taps
 *       through it, and has to allow installs from this app once.</li>
 * </ol>
 *
 * Only an APK that names this package, is newer than the installed build and is
 * signed with the same key is ever handed to any of them.
 */
public final class HerstelUpdate {

    /** Where the update stands; the gate on the screen is drawn from this. */
    public enum State {
        /** Nothing asked yet. */
        IDLE,
        /** Asking GitHub for the newest release. */
        CHECKING,
        /** GitHub could not be reached: the app cannot tell whether it is current. */
        CHECK_FAILED,
        /** This build is the newest one: the app works. */
        UP_TO_DATE,
        /** A newer build exists and is not downloaded yet. */
        AVAILABLE,
        DOWNLOADING,
        /** The newer build is here, checked, and waiting for the install. */
        READY,
        /** The install was started and Android is replacing the app. */
        INSTALLING,
        /** The root shell is installing it: the app restarts by itself. */
        WAITING,
        DOWNLOAD_FAILED,
        /** The install was refused (another key, or no installer at all). */
        REFUSED,
        /** No root: Android's installer has to be allowed and tapped through. */
        NO_ROOT
    }

    /** What the screen is told: every step, with the latest build's name. */
    public interface Listener {
        void onState(State state, String version, int percent, String detail);
    }

    static final class Release {
        final long build;
        final String name;
        final String url;

        Release(long build, String name, String url) {
            this.build = build;
            this.name = name;
            this.url = url;
        }
    }

    private static final String TAG = "HerstelUpdate";
    /** This app's asset in each release (see .github/workflows/build.yml). */
    private static final String ASSET = "AstraHerstel.apk";
    private static final String APK_MIME = "application/vnd.android.package-archive";
    /** Where the root script finds the APK it installs (and takes away again). */
    private static final String SHELL_APK = "/data/local/tmp/astra_herstel_update.apk";
    private static final String SHELL_SCRIPT = "/data/local/tmp/astra_herstel_install.sh";
    private static final String APK_FILE = "AstraHerstel.apk";
    private static final String LOG_FILE = "install.log";

    private static final Handler MAIN = new Handler(Looper.getMainLooper());
    private static Listener listener;
    private static State state = State.IDLE;
    private static int percent;
    private static String detail = "";
    private static Release latest;
    /** A check or a download is running: a second tap does nothing. */
    private static boolean busy;

    private HerstelUpdate() {
    }

    /** The screen listens from now on, and hears where things stand at once. */
    public static void watch(Listener screen) {
        listener = screen;
        deliver();
    }

    public static void unwatch(Listener screen) {
        if (listener == screen) listener = null;
    }

    public static State state() {
        return state;
    }

    /** The newest build GitHub offered, or -1 before one was found. */
    public static long latestBuild() {
        return latest == null ? -1L : latest.build;
    }

    public static String latestName() {
        return latest == null ? "" : latest.name;
    }

    /** Where the newest build can be downloaded by hand, for a unit that cannot install it. */
    public static String downloadPage() {
        return "https://github.com/" + BuildConfig.GITHUB_OWNER + "/" + BuildConfig.GITHUB_REPO
                + "/releases/latest/download/" + ASSET;
    }

    /**
     * Asks GitHub for the newest release and compares it with this build. Called
     * when the app opens, when it comes back to the front, and from the gate.
     */
    public static void check(final Context context) {
        final Context app = context.getApplicationContext();
        if (busy) return;
        busy = true;
        publish(State.CHECKING, 0, "");
        new Thread(new Runnable() {
            @Override
            public void run() {
                final Release found = fetchLatest();
                MAIN.post(new Runnable() {
                    @Override
                    public void run() {
                        busy = false;
                        if (found == null) {
                            publish(State.CHECK_FAILED, 0, "");
                            return;
                        }
                        latest = found;
                        if (found.build <= installedBuild(app)) {
                            File old = apkFile(app);
                            if (old.exists() && !old.delete()) Log.w(TAG, "old update APK stays in " + old);
                            clearLog(app);
                            publish(State.UP_TO_DATE, 0, installedName(app));
                        } else if (verified(app, apkFile(app))) {
                            // Downloaded by an earlier run: a check at start finds it again.
                            publish(State.READY, 0, installedName(app));
                        } else {
                            publish(State.AVAILABLE, 0, installedName(app));
                        }
                    }
                });
            }
        }, "herstel-update-check").start();
    }

    /** Downloads the newest build and then installs it: the one button on the gate. */
    public static void update(final Context context) {
        final Context app = context.getApplicationContext();
        if (busy) return;
        final Release release = latest;
        if (release == null || release.url.isEmpty()) {
            check(app);
            return;
        }
        busy = true;
        publish(State.DOWNLOADING, 0, installedName(app));
        new Thread(new Runnable() {
            @Override
            public void run() {
                final File file = apkFile(app);
                final boolean downloaded = fetch(release.url, file);
                MAIN.post(new Runnable() {
                    @Override
                    public void run() {
                        busy = false;
                        if (!downloaded || !verified(app, file)) {
                            if (file.exists() && !file.delete()) Log.w(TAG, "update APK stays in " + file);
                            publish(State.DOWNLOAD_FAILED, 0, "");
                            return;
                        }
                        publish(State.READY, 0, installedName(app));
                        install(app);
                    }
                });
            }
        }, "herstel-update-download").start();
    }

    /** Hands the downloaded APK to the root shell, or to Android's installer. */
    public static void install(final Context context) {
        final Context app = context.getApplicationContext();
        final File file = apkFile(app);
        if (!verified(app, file)) {
            publish(State.DOWNLOAD_FAILED, 0, "");
            return;
        }
        publish(State.INSTALLING, 0, "");
        new Thread(new Runnable() {
            @Override
            public void run() {
                shellInstall(app, file, false);
            }
        }, "herstel-update-install").start();
    }

    /**
     * The way out of "another key": the app is uninstalled first, then the newest
     * build is installed in its place. With root that is one detached script;
     * without it the driver uninstalls from Android's own app page.
     */
    public static void uninstallAndInstall(final Context context) {
        final Context app = context.getApplicationContext();
        final File file = apkFile(app);
        if (!verified(app, file)) {
            publish(State.DOWNLOAD_FAILED, 0, "");
            return;
        }
        publish(State.INSTALLING, 0, "fresh");
        new Thread(new Runnable() {
            @Override
            public void run() {
                if (shellInstall(app, file, true)) return;
                MAIN.post(new Runnable() {
                    @Override
                    public void run() {
                        publish(State.NO_ROOT, 0, "uninstall");
                        open(app, new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                                Uri.parse("package:" + app.getPackageName())));
                    }
                });
            }
        }, "herstel-update-fresh").start();
    }

    /** Opens a page (Android's app page, or the release page) in a task of its own. */
    public static void open(Context context, Intent intent) {
        try {
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            context.startActivity(intent);
        } catch (Exception e) {
            Log.w(TAG, "could not open " + intent, e);
        }
    }

    /** The release page, for a unit where Android will not install the APK itself. */
    public static void openDownloadPage(Context context) {
        open(context, new Intent(Intent.ACTION_VIEW, Uri.parse(downloadPage())));
    }

    /**
     * Installs [file] through the root shell. False when there is no root (or the
     * copy failed), so the caller can fall back to Android's own installer.
     */
    private static boolean shellInstall(Context app, File file, boolean fresh) {
        if (shell("cp '" + file.getAbsolutePath() + "' " + SHELL_APK) != 0) {
            MAIN.post(new Runnable() {
                @Override
                public void run() {
                    installWithAndroid(app, file);
                }
            });
            return false;
        }
        if (!writeScript(app)) {
            MAIN.post(new Runnable() {
                @Override
                public void run() {
                    installWithAndroid(app, file);
                }
            });
            return false;
        }
        // Detached: replacing (or removing) this app ends this app's own process,
        // so the script that does it must not be a child of it.
        String command = "nohup sh " + SHELL_SCRIPT + (fresh ? " fresh" : " keep")
                + " '" + logFile(app).getAbsolutePath() + "' >/dev/null 2>&1 &";
        if (shell(command) != 0) {
            MAIN.post(new Runnable() {
                @Override
                public void run() {
                    installWithAndroid(app, file);
                }
            });
            return false;
        }
        publish(State.WAITING, 0, fresh ? "fresh" : "");
        return true;
    }

    /**
     * Writes the install script to /data/local/tmp through the root shell. It
     * writes what it did to a log in the app's cache, because the app's process
     * is gone by the time the install is done; the next start reads it.
     */
    private static boolean writeScript(Context app) {
        String script = ""
                + "#!/system/bin/sh\n"
                + "# Astra Herstel installs its own update. The app's process ends when\n"
                + "# the APK replaces it, so this runs detached and logs what it did.\n"
                + "APK=" + SHELL_APK + "\n"
                + "MODE=\"$1\"\n"
                + "LOG=\"$2\"\n"
                + "PKG=" + PKG + "\n"
                + "sleep 1\n"
                + ": > \"$LOG\"\n"
                + "if [ \"$MODE\" = fresh ]; then\n"
                + "  echo UNINSTALL >> \"$LOG\"\n"
                + "  pm uninstall \"$PKG\" >> \"$LOG\" 2>&1\n"
                + "fi\n"
                + "out=$(pm install -r -d \"$APK\" 2>&1)\n"
                + "echo \"$out\" >> \"$LOG\"\n"
                + "case \"$out\" in\n"
                + "  *Success*) echo INSTALLED >> \"$LOG\" ;;\n"
                + "  *) echo FAILED >> \"$LOG\" ;;\n"
                + "esac\n"
                + "rm -f \"$APK\"\n"
                + "sleep 2\n"
                + "monkey -p \"$PKG\" -c android.intent.category.LAUNCHER 1 >/dev/null 2>&1\n";
        OutputStream stdin = null;
        Process process = null;
        try {
            process = new ProcessBuilder("su", "-c", "cat > " + SHELL_SCRIPT).redirectErrorStream(true).start();
            stdin = process.getOutputStream();
            stdin.write(script.getBytes("UTF-8"));
            stdin.flush();
            stdin.close();
            stdin = null;
            if (process.waitFor() != 0) return false;
            return shell("chmod 700 " + SHELL_SCRIPT) == 0;
        } catch (Exception e) {
            Log.w(TAG, "could not write " + SHELL_SCRIPT, e);
            return false;
        } finally {
            if (stdin != null) try {
                stdin.close();
            } catch (Exception ignored) {
                // The pipe is gone with the process.
            }
            if (process != null) process.destroy();
        }
    }

    /** Runs one command as root; -1 when there is no root shell at all. */
    private static int shell(String command) {
        Process process = null;
        try {
            process = new ProcessBuilder("su", "-c", command).redirectErrorStream(true).start();
            // Nothing reads the output: drain it so the shell cannot block on a full pipe.
            InputStream output = process.getInputStream();
            byte[] sink = new byte[512];
            while (output.read(sink) >= 0) {
                // Discard.
            }
            return process.waitFor();
        } catch (Exception e) {
            return -1;
        } finally {
            if (process != null) process.destroy();
        }
    }

    /** No root: Android's installer, which needs "install unknown apps" for this app. */
    private static void installWithAndroid(Context context, File file) {
        try {
            PackageManager pm = context.getPackageManager();
            if (!pm.canRequestPackageInstalls()) {
                publish(State.NO_ROOT, 0, "allow");
                open(context, new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                        Uri.parse("package:" + context.getPackageName())));
                return;
            }
            Uri uri = FileProvider.getUriForFile(context, context.getPackageName() + ".updates", file);
            Intent install = new Intent(Intent.ACTION_VIEW)
                    .setDataAndType(uri, APK_MIME)
                    .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            open(context, install);
            publish(State.INSTALLING, 0, "android");
        } catch (Exception e) {
            Log.w(TAG, "Android's installer refused the update", e);
            publish(State.REFUSED, 0, String.valueOf(e.getMessage()));
        }
    }

    /** The release GitHub calls "latest", or null when it cannot be read. */
    private static Release fetchLatest() {
        HttpURLConnection connection = null;
        try {
            connection = (HttpURLConnection) new URL(LATEST_URL).openConnection();
            connection.setRequestProperty("Accept", "application/vnd.github+json");
            connection.setRequestProperty("User-Agent", "Astra-Herstel-Updater");
            connection.setConnectTimeout(10000);
            connection.setReadTimeout(10000);
            if (connection.getResponseCode() != HttpURLConnection.HTTP_OK) return null;
            String body = readAll(connection.getInputStream());
            JSONObject json = new JSONObject(body);
            Long build = parseBuild(json.optString("tag_name"));
            if (build == null) return null;
            JSONArray assets = json.optJSONArray("assets");
            if (assets == null) return null;
            for (int i = 0; i < assets.length(); i++) {
                JSONObject asset = assets.getJSONObject(i);
                String name = asset.optString("name");
                if (!isUpdateApk(name)) continue;
                String url = asset.optString("browser_download_url");
                // The URL comes out of a document read over the network: GitHub's hosts only.
                if (allowed(url)) return new Release(build, json.optString("tag_name"), url);
            }
            return null;
        } catch (Exception e) {
            Log.w(TAG, "GitHub could not be asked for the newest release", e);
            return null;
        } finally {
            if (connection != null) connection.disconnect();
        }
    }

    /**
     * Downloads [url] to [file], following GitHub's redirect to its download host
     * and reporting whole percents; true only for a complete file.
     */
    private static boolean fetch(String url, File file) {
        String next = url;
        for (int hop = 0; hop < 5; hop++) {
            HttpURLConnection connection = null;
            try {
                connection = (HttpURLConnection) new URL(next).openConnection();
                connection.setInstanceFollowRedirects(false);
                connection.setRequestProperty("User-Agent", "Astra-Herstel-Updater");
                connection.setConnectTimeout(15000);
                connection.setReadTimeout(30000);
                int code = connection.getResponseCode();
                if (code >= 300 && code < 400) {
                    String location = connection.getHeaderField("Location");
                    if (!allowed(location)) return false;
                    next = location;
                    continue;
                }
                if (code != HttpURLConnection.HTTP_OK) return false;
                long total = connection.getContentLengthLong();
                File parent = file.getParentFile();
                if (parent != null && !parent.isDirectory() && !parent.mkdirs()) return false;
                InputStream input = connection.getInputStream();
                FileOutputStream output = new FileOutputStream(file);
                try {
                    byte[] buffer = new byte[64 * 1024];
                    long done = 0;
                    int lastPercent = -1;
                    int read;
                    while ((read = input.read(buffer)) >= 0) {
                        output.write(buffer, 0, read);
                        done += read;
                        if (total > 0) {
                            int percent = (int) (done * 100 / total);
                            if (percent != lastPercent) {
                                lastPercent = percent;
                                publish(State.DOWNLOADING, percent, "");
                            }
                        }
                    }
                    output.flush();
                    if (total > 0 && done != total) return false;
                } finally {
                    output.close();
                    input.close();
                }
                return file.length() > 0;
            } catch (Exception e) {
                Log.w(TAG, "download from " + next + " failed", e);
                return false;
            } finally {
                if (connection != null) connection.disconnect();
            }
        }
        return false;
    }

    /**
     * True when [file] is an Astra Herstel APK, newer than the one installed and
     * signed with the same key: nothing else is ever installed.
     */
    static boolean verified(Context context, File file) {
        if (file == null || !file.isFile() || file.length() == 0) return false;
        PackageManager pm = context.getPackageManager();
        PackageInfo archive = pm.getPackageArchiveInfo(file.getAbsolutePath(), PackageManager.GET_SIGNATURES);
        if (archive == null || !context.getPackageName().equals(archive.packageName)) return false;
        if (!isNewer(versionCode(archive), installedBuild(context))) return false;
        return signedAsWeAre(signers(archive), installed(context));
    }

    /** The signers of the installed app, or an empty set when they cannot be read. */
    private static Set<String> installed(Context context) {
        try {
            PackageInfo info = context.getPackageManager()
                    .getPackageInfo(context.getPackageName(), PackageManager.GET_SIGNATURES);
            return signers(info);
        } catch (Exception e) {
            Log.w(TAG, "the installed signers could not be read", e);
            return new HashSet<String>();
        }
    }

    @SuppressWarnings("deprecation")
    static Set<String> signers(PackageInfo info) {
        Set<String> out = new HashSet<String>();
        Signature[] signatures = info == null ? null : info.signatures;
        if (signatures == null || signatures.length == 0) return out;
        for (Signature signature : signatures) {
            if (signature != null) out.add(signature.toCharsString());
        }
        return out;
    }

    static long versionCode(PackageInfo info) {
        return info == null ? -1L : info.getLongVersionCode();
    }

    static long installedBuild(Context context) {
        try {
            return versionCode(context.getPackageManager().getPackageInfo(context.getPackageName(), 0));
        } catch (Exception e) {
            // Unknown: treat this build as the newest, so nothing installs over it.
            return Long.MAX_VALUE;
        }
    }

    private static String installedName(Context context) {
        try {
            String name = context.getPackageManager()
                    .getPackageInfo(context.getPackageName(), 0).versionName;
            return name == null ? "" : name;
        } catch (Exception e) {
            return "";
        }
    }

    private static File apkFile(Context context) {
        return new File(new File(context.getCacheDir(), "updates"), APK_FILE);
    }

    private static File logFile(Context context) {
        return new File(new File(context.getCacheDir(), "updates"), LOG_FILE);
    }

    /**
     * What the install script wrote last time ("INSTALLED", or "FAILED" and why),
     * or an empty string: the app reads it at its next start, since its own
     * process ended while the install ran.
     */
    public static String installLog(Context context) {
        File log = logFile(context);
        if (!log.isFile()) return "";
        try {
            return readAll(new java.io.FileInputStream(log)).trim();
        } catch (Exception e) {
            return "";
        }
    }

    private static void clearLog(Context context) {
        File log = logFile(context);
        if (log.exists() && !log.delete()) Log.w(TAG, "install log stays in " + log);
    }

    // ---------------------------------------------------------------- state

    /** Every step goes through here: the state first, then the screen on the main thread. */
    private static void publish(State next, int pct, String extra) {
        state = next;
        percent = pct;
        detail = extra;
        if (Looper.myLooper() == Looper.getMainLooper()) {
            deliver();
        } else {
            MAIN.post(new Runnable() {
                @Override
                public void run() {
                    deliver();
                }
            });
        }
    }

    private static void deliver() {
        Listener screen = listener;
        if (screen == null) return;
        screen.onState(state, latest == null ? "" : latest.name, percent, detail);
    }

    // ------------------------------------------------- what a release says

    /** The build number a release tag carries (v1.0.42 is 42), or null without one. */
    static Long parseBuild(String tag) {
        if (tag == null) return null;
        java.util.regex.Matcher numbers = java.util.regex.Pattern.compile("(\\d+)").matcher(tag);
        String last = null;
        while (numbers.find()) last = numbers.group(1);
        if (last == null) return null;
        try {
            return Long.valueOf(last);
        } catch (NumberFormatException e) {
            return null;
        }
    }

    /** This app's asset; the launcher's and the companion's are named differently. */
    static boolean isUpdateApk(String name) {
        return name != null && name.equalsIgnoreCase(ASSET);
    }

    /** A release is an update only when it carries a higher build number. */
    static boolean isNewer(long release, long installed) {
        return release > installed;
    }

    /** The same key, or nothing: an APK signed with another key cannot replace this one. */
    static boolean signedAsWeAre(Set<String> theirs, Set<String> ours) {
        return ours != null && !ours.isEmpty() && ours.equals(theirs);
    }

    /** A download is only followed on GitHub's own hosts, over https. */
    private static boolean allowed(String url) {
        if (url == null || !url.startsWith("https://")) return false;
        String host = Uri.parse(url).getHost();
        return host != null && ALLOWED_HOSTS.contains(host.toLowerCase(java.util.Locale.US));
    }

    private static String readAll(InputStream input) throws java.io.IOException {
        java.io.ByteArrayOutputStream out = new java.io.ByteArrayOutputStream();
        byte[] buffer = new byte[8192];
        int read;
        while ((read = input.read(buffer)) >= 0) out.write(buffer, 0, read);
        input.close();
        return new String(out.toByteArray(), "UTF-8");
    }

    /** This app's own package, as the install script names it. */
    private static final String PKG = "com.astra.herstel";
    private static final String LATEST_URL =
            "https://api.github.com/repos/" + BuildConfig.GITHUB_OWNER + "/" + BuildConfig.GITHUB_REPO + "/releases/latest";
    private static final Set<String> ALLOWED_HOSTS = new HashSet<String>(java.util.Arrays.asList(
            "github.com", "objects.githubusercontent.com", "release-assets.githubusercontent.com"));
}
