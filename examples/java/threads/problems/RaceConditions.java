package com.revature.threads.problems;

public class RaceConditions {
    private static int counter = 0;

    public static void main(String[] args) throws InterruptedException {
        int numThreads = 1000;
        Thread[] threads = new Thread[numThreads];

        // Each thread increments the counter once
        for (int i = 0; i < numThreads; i++) {
            threads[i] = new Thread(() -> counter += 1);
            threads[i].start();
        }

        // Wait for all threads to finish
        for (Thread t : threads) {
            t.join();
        }

        /*
         *  Thread 10: [counter = 9] -> counter++
         *  Thread 11: [counter = 9] -> counter++
         */
        System.out.println("Expected: " + numThreads);
        System.out.println("Actual: " + counter);
    }
}
