package com.astra.herstel;

import org.junit.Test;

import java.util.HashSet;
import java.util.Set;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

/**
 * What the updater decides without a network: the release tag's build number,
 * which APK of a release is this app's own, and which APK is allowed to
 * replace this one. The download and the install need a unit; these do not.
 */
public class HerstelUpdateTest {

    @Test
    public void theReleaseTagsBuildNumberIsWhatIsCompared() {
        assertEquals(Long.valueOf(42L), HerstelUpdate.parseBuild("v1.0.42"));
        assertEquals(Long.valueOf(42L), HerstelUpdate.parseBuild("1.0.42"));
        assertEquals(Long.valueOf(231L), HerstelUpdate.parseBuild("v1.0.231-herstel"));
        assertEquals(Long.valueOf(7L), HerstelUpdate.parseBuild(" v1.0.7 "));
        // No tag, no number, or a tag without one: not a release this app installs.
        assertNull(HerstelUpdate.parseBuild(null));
        assertNull(HerstelUpdate.parseBuild(""));
        assertNull(HerstelUpdate.parseBuild("herstel"));
    }

    @Test
    public void onlyThisAppsOwnAssetIsAnUpdate() {
        assertTrue(HerstelUpdate.isUpdateApk("AstraHerstel.apk"));
        // The launcher and the companion sit in the same release, with their own updates.
        assertFalse(HerstelUpdate.isUpdateApk("Astra.apk"));
        assertFalse(HerstelUpdate.isUpdateApk("AstraLink.apk"));
        assertFalse(HerstelUpdate.isUpdateApk("Astra-1.0.42-play.apk"));
        assertFalse(HerstelUpdate.isUpdateApk(null));
    }

    @Test
    public void theSameOrAnOlderBuildIsNoUpdate() {
        assertTrue(HerstelUpdate.isNewer(232, 231));
        assertFalse(HerstelUpdate.isNewer(231, 231));
        assertFalse(HerstelUpdate.isNewer(230, 231));
        // A release whose tag carried no number (-1) installs over nothing.
        assertFalse(HerstelUpdate.isNewer(-1, 0));
    }

    @Test
    public void onlyAnApkSignedWithThisAppsKeyReplacesThisApp() {
        Set<String> ours = new HashSet<String>();
        ours.add("a1");
        Set<String> other = new HashSet<String>();
        other.add("b2");
        Set<String> both = new HashSet<String>();
        both.add("a1");
        both.add("b2");
        Set<String> none = new HashSet<String>();

        assertTrue(HerstelUpdate.signedAsWeAre(ours, ours));
        // Another key, or an extra one beside it, cannot replace this app in place.
        assertFalse(HerstelUpdate.signedAsWeAre(other, ours));
        assertFalse(HerstelUpdate.signedAsWeAre(both, ours));
        // Signers that could not be read are a refusal, not a pass.
        assertFalse(HerstelUpdate.signedAsWeAre(none, ours));
        assertFalse(HerstelUpdate.signedAsWeAre(ours, none));
        assertFalse(HerstelUpdate.signedAsWeAre(none, none));
    }
}
