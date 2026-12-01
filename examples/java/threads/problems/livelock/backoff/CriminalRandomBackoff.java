package com.revature.threads.problems.livelock.backoff;

import java.util.concurrent.ThreadLocalRandom;

/*
 * This class showcases a "Randomized Backoff" solution for
 * livelock. See 'PoliceRandomBackoff.java' as well.
 *
 * Each thread is given a random amount of time to wait. If
 * another thread still has not reacted, this threa will go
 * first. Because the waits differ, one thread will break the
 * livelock standoff and the other will then simply respond.
 */
public class CriminalRandomBackoff {
    /*
     * The Volatile keyword in Java ensures that a variable
     * is always read from and written to main memory immediately.
     *
     * i.e. this ensures that any changes to made to a variable
     * are immediately visible to all threads.
     */
    private volatile boolean hostageReleased = false;

    public void releaseHostage(PoliceRandomBackoff police) {
        if (!police.isRansomSent()) {
            System.out.println("Criminal: waiting for police to give ransom.");
            sleepRandom();
        }

        /*
            In this scenario - one thread (the one that 'gives up first' would
            in theory not complete it's work successfully, or only complete it
            partially, in favor of allowing other threads to actually complete
            their work.

            In this case, it would make sense to log the partial completion and
            restart/redo this thread's work as needed later!
         */
        boolean wentFirst = !police.isRansomSent();
        System.out.println(wentFirst
                ? "Criminal: police haven't moved -- releasing hostage FIRST"
                : "Criminal: ransom received -- releasing hostage");
        this.hostageReleased = true;
    }

    public boolean isHostageReleased() {
        return this.hostageReleased;
    }

    private void sleepRandom() {
        try {
            Thread.sleep(ThreadLocalRandom.current().nextLong(500, 2000));
        } catch (InterruptedException ex) {
            Thread.currentThread().interrupt();
        }
    }
}
