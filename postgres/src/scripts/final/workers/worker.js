async function worker() {
  const args = JSON.parse(process.env.TASK_ARGS);

  console.log("Worker started:", args);

  console.log("Processing...");

  await new Promise(resolve => setTimeout(resolve, 3000));

  console.log("Processing completed!");

  console.error("Example error log");
}

worker();
