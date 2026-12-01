package com.revature.threads.problems.livelock.limits;

/*
 * This class showcases a "Limited Retries" solution for
 * livelock. See 'PoliceLimitedRetries.java' as well.
 * Here, the "standoff" isn't resolved, but it is now BOUNDED.
 *
 * After MAX_ATTEMPTS the thread stops retrying and reports
 * failure instead of looping forever.
 *
 * Note: A 'limited retries' strategy should also use some
 * mechanism to 'retry in the future' if the work still
 * needs to get done at some point.
 */
public class CriminalLimitedRetries {
    private static final int MAX_ATTEMPTS = 5;
    private volatile boolean hostageReleased = false;

    public boolean releaseHostage(PoliceLimitedRetries police) {
        for (int attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
            if (police.isRansomSent()) {
                System.out.println("Criminal: Releasing Hostage");
                this.hostageReleased = true;
                return true;
            }

            System.out.println("Criminal: waiting for police to give ransom. (attempt "
                    + attempt + "/" + MAX_ATTEMPTS + ")");
            try {
                Thread.sleep(1000);
            } catch (InterruptedException ex) {
                Thread.currentThread().interrupt();
                return false;
            }
        }

        System.out.println("Criminal: giving up after " + MAX_ATTEMPTS + " attempts");
        return false;
    }

    public boolean isHostageReleased() {
        return this.hostageReleased;
    }
}
