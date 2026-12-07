const worker = () => {
  const { workerData, parentPort } = require("worker_threads");

  const sharedArray = new Int32Array(workerData); // incoming data
  Atomics.add(sharedArray, 0, 100);

  let result = 0;
  for (let i = 0; i < 1e9; i++) {
    result += i;
  }
  parentPort.postMessage(result);
};

worker();
