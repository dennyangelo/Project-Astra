// Astra Herstel: one button that puts the unit back the way it was set up
// (bar heights, bottom bar app, overlays, LSPosed module, fullscreen, USB host).
// The work is done by assets/herstel.sh as root; the screen only shows it.
//
// Published as AstraHerstel.apk in every GitHub release, beside Astra and
// AstraLink, and updated by itself from there (HerstelUpdate.java).
plugins {
    id("com.android.application")
}

android {
    namespace = "com.astra.herstel"
    compileSdk = 36

    // Same release key as the launcher and the companion, supplied by CI: a
    // build signed with another key cannot install over this one.
    val keystorePath = providers.environmentVariable("KEYSTORE_FILE").orNull
    val releaseKeystore = keystorePath?.let { file(it) }?.takeIf { it.exists() }

    defaultConfig {
        applicationId = "com.astra.herstel"
        // The unit runs Android 10; the app only uses APIs its shell needs.
        minSdk = 29
        // 29 on purpose: a newer target would bring storage and package-visibility
        // rules the recovery script has no need for (same as the first builds).
        targetSdk = 29
        // The CI run number, exactly like Astra and AstraLink: the tag's number
        // (v1.0.42) is what the updater compares against, so all three agree.
        versionCode = (System.getenv("VERSION_CODE") ?: "231").toInt()
        versionName = System.getenv("VERSION_NAME") ?: "1.0.231"

        // Where the in-app updater looks for new releases.
        buildConfigField("String", "GITHUB_OWNER", "\"dennyangelo\"")
        buildConfigField("String", "GITHUB_REPO", "\"Project-Astra\"")
    }

    signingConfigs {
        if (releaseKeystore != null) {
            create("release") {
                storeFile = releaseKeystore
                storePassword = providers.environmentVariable("KEYSTORE_PASSWORD").orNull
                keyAlias = providers.environmentVariable("KEY_ALIAS").orNull
                keyPassword = providers.environmentVariable("KEY_PASSWORD").orNull
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            isShrinkResources = false
            signingConfig = if (releaseKeystore != null) {
                signingConfigs.getByName("release")
            } else {
                signingConfigs.getByName("debug")
            }
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    buildFeatures {
        buildConfig = true
    }

    lint {
        abortOnError = false
        checkReleaseBuilds = false
    }

    testOptions {
        unitTests.isReturnDefaultValues = true
    }
}

dependencies {
    // FileProvider: hands the downloaded APK to Android's installer (only on a
    // unit without root, where the shell cannot install it).
    implementation("androidx.core:core:1.13.1")
    // JVM unit tests: the tag-to-build parsing and the asset pick.
    testImplementation("junit:junit:4.13.2")
    testImplementation("org.json:json:20240303")
}
