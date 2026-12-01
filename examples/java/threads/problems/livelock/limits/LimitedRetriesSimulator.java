package com.revature.threads.problems.livelock.limits;

public class LimitedRetriesSimulator {
    static final PoliceLimitedRetries police = new PoliceLimitedRetries();
    static final CriminalLimitedRetries criminal = new CriminalLimitedRetries();

    // The program now ENDS, reporting that the threads did not complete successfully.
    public static void main(String[] args) throws InterruptedException {
        Thread t1 = new Thread(() -> {
            boolean success = police.giveRansom(criminal);
            System.out.println("Police thread finished. Success = " + success);
        });
        Thread t2 = new Thread(() -> {
            boolean success = criminal.releaseHostage(police);
            System.out.println("Criminal thread finished. Success = " + success);
        });

        t1.start();
        t2.start();
        t1.join();
        t2.join();

        System.out.println("Both threads stopped -- the standoff was bounded, not stuck forever.");
    }
}
