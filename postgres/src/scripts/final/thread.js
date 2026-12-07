const main = async () => {
  const { Worker } = require("worker_threads");

  // Each worker has its own V8 isolate and JavaScript heap.
  // Workers share the same process RSS.
  // SharedArrayBuffer allows both threads to access the same underlying memory.
  // Garbage collection is managed separately for each isolate.
  // Synchronization is your responsibility when accessing shared memory.

  // Suppose you have:
  // - 1 main thread
  // - 8 worker threads
  // - 1 GB of shared memory
  // You don't need 8 copies of that 1 GB buffer.

  // All 8 workers can access the same shared memory region.
  // However, each worker still has its own V8 heap, stack, and runtime overhead.

  const sharedBuffer = new SharedArrayBuffer(4);
  const sharedArray = new Int32Array(sharedBuffer);

  const worker = new Worker("./worker.js", {
    workerData: sharedBuffer,
    // additional options
    resourceLimits: {
      maxOldGenerationSizeMb: 256,
      maxYoungGenerationSizeMb: 64,
      stackSizeMb: 4
    }
  });

  worker.on("message", () => {
    console.log("Value:", Atomics.load(sharedArray, 0));
  });
  worker.on("error", console.error);

  worker.on("exit", code => {
    console.log("Worker exited:", code);
  });
};

main();
