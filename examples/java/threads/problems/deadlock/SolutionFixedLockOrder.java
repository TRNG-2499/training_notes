package com.revature.threads.problems.deadlock;

/*
 * This is the 'ideal' solution to Deadlock - fixing the order
 * in which resources are locked (always lock1 before lock2).
 *
 * This will always prevent deadlock, since Threads will always
 * access resources in a consistent order, preventing threads
 * from circularly referencing resources.
 */
public class SolutionFixedLockOrder {
    private final Object lock1 = new Object();
    private final Object lock2 = new Object();

    public void runImplementation1() throws InterruptedException {
        synchronized (lock1) {
            Thread.sleep(10); // same delay as the broken version -- the fix works despite it
            synchronized (lock2) {
                System.out.println("Func 1: " + Thread.currentThread().getName());
            }
        }
    }

    public void runImplementation2() throws InterruptedException {
        synchronized (lock1) { // FIX: was lock2 first in the deadlocking version
            Thread.sleep(10);
            synchronized (lock2) { // FIX: was lock1 second in the deadlocking version
                System.out.println("Func 2: " + Thread.currentThread().getName());
            }
        }
    }
}
