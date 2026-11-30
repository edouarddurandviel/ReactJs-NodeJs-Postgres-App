const hightWaterMarkCalculation = ({
  concurrentStreams = 1,
  memoryBudgetPercent = 5,
  minKB = 16,
  maxKB = 1024
}) => {
    const availableMemoryMB = (process.availableMemory() / 1000000);

    const budgetBytes =
        availableMemoryMB *
        1024 * 1024 *
        (memoryBudgetPercent / 100);

    const perStreamBytes =
        budgetBytes / concurrentStreams;

    return Math.max(
        minKB * 1024,
        Math.min(
        maxKB * 1024,
        perStreamBytes
        )
    );
}

module.exports = { 
   hightWaterMarkCalculation
};
