package com.revature.threads.problems.livelock.limits;

/*
 * This class showcases a "Limited Retries" solution for
 * livelock. See 'CriminalLimitedRetries.java' as well.
 * Here, the "standoff" isn't resolved, but it is now BOUNDED.
 *
 * After MAX_ATTEMPTS the thread stops retrying and reports
 * failure instead of looping forever.
 *
 * Note: A 'limited retries' strategy should also use some
 * mechanism to 'retry in the future' if the work still
 * needs to get done at some point.
 */
public class PoliceLimitedRetries {
    private static final int MAX_ATTEMPTS = 5;
    private volatile boolean ransomSent = false;

    // Returns true if the exchange succeeded, false if police gave up
    public boolean giveRansom(CriminalLimitedRetries criminal) {
        for (int attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
            if (criminal.isHostageReleased()) {
                System.out.println("Police: sent ransom");
                this.ransomSent = true;
                return true;
            }

            System.out.println("Police: waiting for criminal to release hostage. (attempt "
                    + attempt + "/" + MAX_ATTEMPTS + ")");
            try {
                Thread.sleep(1000);
            } catch (InterruptedException ex) {
                Thread.currentThread().interrupt();
                return false;
            }
        }

        // FIX: exit the loop instead of retrying forever
        System.out.println("Police: giving up after " + MAX_ATTEMPTS + " attempts");
        return false;
    }

    public boolean isRansomSent() {
        return this.ransomSent;
    }
}
