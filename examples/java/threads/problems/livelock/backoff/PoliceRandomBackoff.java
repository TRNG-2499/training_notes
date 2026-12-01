package com.revature.threads.problems.livelock.backoff;

import java.util.concurrent.ThreadLocalRandom;

/*
 * This class showcases a "Randomized Backoff" solution for
 * livelock. See 'CriminalRandomBackoff.java' as well.
 *
 * Each thread is given a random amount of time to wait. If
 * another thread still has not reacted, this threa will go
 * first. Because the waits differ, one thread will break the
 * livelock standoff and the other will then simply respond.
 */
public class PoliceRandomBackoff {
    /*
     * The Volatile keyword in Java ensures that a variable
     * is always read from and written to main memory immediately.
     *
     * i.e. this ensures that any changes to made to a variable
     * are immediately visible to all threads.
     */
    private volatile boolean ransomSent = false;

    public void giveRansom(CriminalRandomBackoff criminal) {
        if (!criminal.isHostageReleased()) {
            System.out.println("Police: waiting for criminal to release hostage.");

            // wait a random time (0.5s - 2s) instead of a fixed one
            sleepRandom();
        }

        // Backoff is over. If the criminal STILL hasn't moved, go first.
        boolean wentFirst = !criminal.isHostageReleased();
        System.out.println(wentFirst
                ? "Police: criminal hasn't moved -- sending ransom FIRST"
                : "Police: hostage released -- sending ransom");
        this.ransomSent = true;
    }

    public boolean isRansomSent() {
        return this.ransomSent;
    }

    private void sleepRandom() {
        try {
            Thread.sleep(ThreadLocalRandom.current().nextLong(500, 2000));
        } catch (InterruptedException ex) {
            Thread.currentThread().interrupt();
        }
    }
}
