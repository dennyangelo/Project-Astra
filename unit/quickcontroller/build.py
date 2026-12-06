"""
Build Astra QuickController without Gradle: javac (Java 8) -> d8 -> aapt2 -> apksigner.

    set JAVA_HOME=<jdk 17>
    python build.py            # -> 01_APKs/custom/AstraQuickController.apk
    python build.py install    # + adb install on the unit and start it

Needs the Android SDK (build-tools 35.0.0, platforms/android-29) and openssl.
Signed with the AOSP test key in 07_Source/build_tools/signing_key (same as our other
system-side APKs); updates keep working as long as that key is used.
"""
import os
import shutil
import subprocess
import sys
import tempfile
import zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
SDK = os.environ.get("ANDROID_HOME") or os.path.join(os.environ["LOCALAPPDATA"], "Android", "Sdk")
BT = os.path.join(SDK, "build-tools", "35.0.0")
ANDROID_JAR = os.path.join(SDK, "platforms", "android-29", "android.jar")
KEY_DIR = os.path.join(REPO, "07_Source", "build_tools", "signing_key")
OUT_APK = os.path.join(REPO, "01_APKs", "custom", "AstraQuickController.apk")
ADB = os.environ.get("ADB", r"C:\Users\denny\Downloads\scrcpy-win64-v5.0.1\adb.exe")
UNIT = os.environ.get("UNIT", "192.168.2.25:5555")


def run(cmd, **kw):
    subprocess.run(cmd, check=True, **kw)


def main():
    java_home = os.environ.get("JAVA_HOME")
    if not java_home:
        sys.exit("set JAVA_HOME to a JDK 17")
    javac = os.path.join(java_home, "bin", "javac.exe" if os.name == "nt" else "javac")
    tmp = tempfile.mkdtemp(prefix="qc_")
    try:
        cls = os.path.join(tmp, "cls")
        os.makedirs(cls)
        srcs = []
        for root, _, files in os.walk(os.path.join(HERE, "src")):
            srcs += [os.path.join(root, f) for f in files if f.endswith(".java")]

        # resources first: R.java is needed by nothing (no R references), so compile only
        res_zip = os.path.join(tmp, "res.zip")
        run([os.path.join(BT, "aapt2.exe"), "compile", "--dir", os.path.join(HERE, "res"), "-o", res_zip])
        unsigned = os.path.join(tmp, "unsigned.apk")
        run([os.path.join(BT, "aapt2.exe"), "link", "-o", unsigned, "-I", ANDROID_JAR,
             "--manifest", os.path.join(HERE, "AndroidManifest.xml"),
             "--min-sdk-version", "29", "--target-sdk-version", "29", res_zip])

        run([javac, "-source", "8", "-target", "8", "-bootclasspath", ANDROID_JAR,
             "-encoding", "UTF-8", "-nowarn", "-Xlint:none", "-d", cls] + srcs)
        jar = os.path.join(tmp, "classes.jar")
        with zipfile.ZipFile(jar, "w") as z:
            for root, _, files in os.walk(cls):
                for f in files:
                    full = os.path.join(root, f)
                    z.write(full, os.path.relpath(full, cls).replace(os.sep, "/"))
        dex = os.path.join(tmp, "dex")
        os.makedirs(dex)
        run([os.path.join(BT, "d8.bat"), "-JXmx256m", "--release", "--min-api", "29", "--lib", ANDROID_JAR,
             "--output", dex, jar])
        with zipfile.ZipFile(unsigned, "a", compression=zipfile.ZIP_DEFLATED) as z:
            z.write(os.path.join(dex, "classes.dex"), "classes.dex")

        aligned = os.path.join(tmp, "aligned.apk")
        run([os.path.join(BT, "zipalign.exe"), "-f", "4", unsigned, aligned])
        pk8 = os.path.join(tmp, "testkey.pk8")
        run(["openssl", "pkcs8", "-topk8", "-nocrypt", "-outform", "DER",
             "-in", os.path.join(KEY_DIR, "testkey.pem"), "-out", pk8])
        os.makedirs(os.path.dirname(OUT_APK), exist_ok=True)
        run([os.path.join(BT, "apksigner.bat"), "sign", "--key", pk8,
             "--cert", os.path.join(KEY_DIR, "testcert.pem"), "--out", OUT_APK, aligned])
        print(f"BUILT {OUT_APK} ({os.path.getsize(OUT_APK):,} bytes)")

        if len(sys.argv) > 1 and sys.argv[1] == "install":
            run([ADB, "-s", UNIT, "install", "-r", OUT_APK])
            run([ADB, "-s", UNIT, "shell", "am start-foreground-service -n com.astra.quickcontroller/.BallService"])
            print("INSTALLED")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    main()
