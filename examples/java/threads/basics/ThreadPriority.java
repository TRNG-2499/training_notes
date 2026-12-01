package com.revature.threads.basics;

/*
	The Following example showcases Thread Priority
 */
public class ThreadPriority {
	// Same amount of CPU-bound work for each thread, so the only difference is priority
	static final long WORK_UNITS = 2_000_000_000L;

	public static void main(String[] args) throws InterruptedException {
		HighPriorityThread hiThread = new HighPriorityThread();
		hiThread.setName( "HIGH" );
		// There is no difference if I were do declare the following like this:
		// hiThread.setPriority( 10 );
		hiThread.setPriority( Thread.MAX_PRIORITY );   // Priority 10

		LowPriorityThread loThread = new LowPriorityThread();
		loThread.setName( "LOW" );
		loThread.setPriority( Thread.MIN_PRIORITY );   // Priority 1

		// Start the LOW thread first, giving it a head start.
		// The scheduler should still favor HIGH, so it should finish first.
		loThread.start(); // begin work...
		hiThread.start(); // begin work...

		hiThread.join();
		loThread.join();
		System.out.println( "Both threads finished." );
	}

	// Shared CPU-bound work: counts up, printing progress every 25%
	static void doWork() {
		String name = Thread.currentThread().getName();
		int priority = Thread.currentThread().getPriority();
		long start = System.currentTimeMillis();
		long sum = 0;

		for (long i = 1; i <= WORK_UNITS; i++) {
			sum += i % 7;	// Arbitrary work - adding mod 7 of i to a running total...
			if (i % (WORK_UNITS / 4) == 0) {
				System.out.printf( "%-4s (priority %2d) is %3d%% done%n",
						name, priority, i * 100 / WORK_UNITS );
			}
		}

		long elapsed = System.currentTimeMillis() - start;
		System.out.printf( ">>> %s (priority %d) FINISHED in %d ms (sum= %d)%n",
				name, priority, elapsed, sum );
	}
}

class HighPriorityThread extends Thread {
	@Override
	public void run() {
		ThreadPriority.doWork();
	}
}

class LowPriorityThread extends Thread {
	@Override
	public void run() {
		ThreadPriority.doWork();
	}
}
