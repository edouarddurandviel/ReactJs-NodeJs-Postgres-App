const v8 = require("node:v8");

function logMemory() {
  const available = process.availableMemory();
  const usage = process.memoryUsage();

  // rss: Total resident memory for the process.
  // heapUsed: Currently used V8 heap.
  // heapTotal: V8 heap allocated.
  // external: Native memory associated with JavaScript objects.

  console.log("log", {
    availableMemory_MB: Math.round(available / 1024 / 1024),
    memoryUsage_MB: Math.round(usage.heapUsed / 1024 / 1024),
    memoryUsage_rss_MB: Math.round(usage.rss / 1024 / 1024),
    memoryUsage_arrayBuffers_MB: Math.round(usage.arrayBuffers / 1024 / 1024)
  });
}

const hightWaterMarkCalculation = (
  v_concurrentStreams,
  v_memoryBudgetPercent,
  v_minKB,
  v_maxKB,
  v_objectMode
) => {
  const concurrentStreams = v_concurrentStreams || 1;
  const memoryBudgetPercent = v_memoryBudgetPercent || 5;
  const minKB = v_minKB || 16;
  const maxKB = v_maxKB || 1024;
  const objectMode = v_objectMode || false;

  const { heap_size_limit } = v8.getHeapStatistics();
  const heapSizeIn_GB = heap_size_limit / (1024 * 1024 * 1024); // GB GigaBytes;
  console.log("Head size limit:", `${heapSizeIn_GB} GB`);

  logMemory();

  const availableMemory_Bytes = process.availableMemory(); // in bytes
  const availableMemory_MB = availableMemory_Bytes / 1024 / 1024; // MB (byte / 1 Million)

  console.log("availableMemory_Bytes:", availableMemory_Bytes);
  console.log("availableMemory_MB:", availableMemory_Bytes / 1024 / 1024);
  console.log("is:", availableMemory_MB * 1024 * 1024, "availableMemory_Bytes");

  const budget_Bytes = availableMemory_MB * 1024 * 1024 * (memoryBudgetPercent / 100);

  console.log("nbre streams:", concurrentStreams);

  const perStream_Bytes = budget_Bytes / concurrentStreams;

  console.log(
    "hightWaterMarkCalculation:",
    Math.max(minKB * 1024, Math.min(maxKB * 1024, perStream_Bytes))
  );

  return Math.max(minKB * 1024, Math.min(maxKB * 1024, perStream_Bytes));
};

module.exports = {
  hightWaterMarkCalculation
};
