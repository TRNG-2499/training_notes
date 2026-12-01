package com.revature.threads.problems.livelock.backoff;

public class BackoffSimulator {
    static final PoliceRandomBackoff police = new PoliceRandomBackoff();
    static final CriminalRandomBackoff criminal = new CriminalRandomBackoff();

    // Unlike the original, this one finishes. Each time this file is
    // run, "who goes first" (police vs criminal) should change
    public static void main(String[] args) throws InterruptedException {
        Thread t1 = new Thread(() -> police.giveRansom(criminal));
        Thread t2 = new Thread(() -> criminal.releaseHostage(police));

        t1.start();
        t2.start();
        t1.join();
        t2.join();

        System.out.println("Both threads finished -- no livelock!");
    }
}
