package com.revature.threads.problems.deadlock;

public class SolutionSimulator {
    // Functional interface so the helper can accept methods that throw InterruptedException
    interface InterruptibleTask {
        void run() throws InterruptedException;
    }

    private static Thread startThread(InterruptibleTask task, String name) {
        Thread t = new Thread(() -> {
            try {
                task.run();
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }, name);
        t.start();
        return t;
    }

    public static void main(String[] args) throws InterruptedException {
        SolutionFixedLockOrder ordered = new SolutionFixedLockOrder();

        System.out.println("=== Deadlock Solution: Consistent Lock Order ===");
        for (int i = 0; i < 10; i++) {
            Thread t1 = startThread(ordered::runImplementation1, "Run 1");
            Thread t2 = startThread(ordered::runImplementation2, "Run 2");
            t1.join();
            t2.join();
        }

        System.out.println("Solutions completed -- no deadlock!");
    }
}
