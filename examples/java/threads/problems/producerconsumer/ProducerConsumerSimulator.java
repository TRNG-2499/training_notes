package com.revature.threads.problems.producerconsumer;

import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.TimeUnit;

/*
 * PRODUCER-CONSUMER PROBLEM: one or more "producer" threads generate data
 * and add it to a shared buffer, while one or more "consumer" threads
 * remove and process that data. The challenge is coordinating them safely:
 *   - The producer must not add to the buffer when it's full.
 *   - The consumer must not remove from the buffer when it's empty.
 *   - Both threads are reading/writing shared data, so access must be
 *     synchronized to avoid race conditions.
 *
 * SOLUTION USED HERE: Java's 'BlockingQueue' handles all of that coordination
 * for us automatically:
 *   - queue.put(item)  -> adds an item, but WAITS if the queue is full.
 *   - queue.take()     -> removes an item, but WAITS if the queue is empty.
 * This means we don't have to manually write wait()/notify() logic or
 * worry about locking. BlockingQueue is thread-safe by design.
 */
public class ProducerConsumerSimulator {
    public static void main(String[] args) {
        /*
         * Here we are using the BlockingQueue with a fixed capacity
         * of 5 (due to use of 'ArrayBlockingQueue' implementation).
         *
         * Once it holds 5 items, any producer calling put() will
         * pause until the consumer makes room by calling take().
         */
        BlockingQueue<Integer> sharedQueue = new ArrayBlockingQueue<>(5);

        Thread producerThread1 = new Thread(new Producer(sharedQueue), "Producer 1");
        Thread producerThread2 = new Thread(new Producer(sharedQueue), "Producer 2");
        Thread producerThread3 = new Thread(new Producer(sharedQueue), "Producer 3");
        Thread consumerThread1 = new Thread(new Consumer(sharedQueue), "Consumer 1");
        Thread consumerThread2 = new Thread(new Consumer(sharedQueue), "Consumer 2");

        producerThread1.start();
        producerThread2.start();
        producerThread3.start();
        consumerThread1.start();
        consumerThread2.start();
    }
}

/*
 * Produces integers 1-15 and places them onto the shared queue, one at a
 * time, with a short delay to simulate real work being done.
 */
class Producer implements Runnable {
    private final BlockingQueue<Integer> queue;

    public Producer(BlockingQueue<Integer> queue) {
        this.queue = queue;
    }

    @Override
    public void run() {
        try {
            for (int i = 1; i <= 15; i++) {
                System.out.println(Thread.currentThread().getName() + ": producing item " + i);

                // put() adds the item to the queue. If the queue is full
                // (already holds 5 items), this call BLOCKS until the
                // consumer removes something - this is what prevents the
                // producer from overwhelming the buffer.
                queue.put(i);
                Thread.sleep(200); // simulate time spent "producing" an item
            }
        } catch (InterruptedException ex) {
            ex.printStackTrace();
        }
    }
}

/*
 * Consumes integers from the shared queue and "processes" them, with a
 * short delay to simulate real work being done. Runs slower than the
 * producer on purpose, so you can see the queue fill up.
 */
class Consumer implements Runnable {
    private static final long IDLE_TIMEOUT_SECONDS = 1;
    private final BlockingQueue<Integer> queue;

    public Consumer(BlockingQueue<Integer> queue) {
        this.queue = queue;
    }

    @Override
    public void run() {
        try {
            Integer item;

            // poll(timeout) waits up to 1 second for an item and returns null
            // if none arrives. A null means the queue stayed empty, so we stop.
            while ((item = queue.poll(IDLE_TIMEOUT_SECONDS, TimeUnit.SECONDS)) != null) {
                System.out.println("\t" +Thread.currentThread().getName()+": consumed item " + item);
                Thread.sleep(500); // simulate time spent "processing" an item
            }

            System.out.println("\t" + Thread.currentThread().getName()
                    + ": queue empty -- shutting down");
        } catch (InterruptedException ex) {
            Thread.currentThread().interrupt();
        }
    }
}