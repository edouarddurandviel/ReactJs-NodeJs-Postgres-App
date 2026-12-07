const main = async () => {
  const forkProcess = async args => {
    const { spawn } = require("child_process");

    const instruction_args = {
      docPath: "/bucket/template/html",
      docText: "Un peu de textes",
      docData: ["paris", "lille", "strasbourg"],
      action: args.action,
      jobid: args.jobId
    };

    // Starts an executable with arguments.
    // Does not automatically establish a Node.js IPC channel.
    // Communicates through stdin, stdout and stderr by default.
    // Useful for executing shell commands, other programs, or Node.js processes.

    // sans communication ipc avec le parent (send/once)
    // creates a new node process
    const child = spawn(
      process.execPath,
      [
        "--max-old-space-size=2048", // 2GB
        "src\/scripts\/final\/workers\/worker.js"
      ],
      {
        detached: true,
        stdio: ["ignore", "pipe", "pipe"],
        env: {
          ...process.env,
          TASK_ARGS: JSON.stringify(instruction_args)
        }
      }
    );

    child.stdout.on("data", data => {
      console.log("[WORKER]", data.toString().trim());
    });

    // Récupérer les console.error()
    child.stderr.on("data", data => {
      console.error("[WORKER ERROR]", data.toString().trim());
    });

    child.on("exit", (code, signal) => {
      console.log("[WORKER EXIT]", { code, signal });
    });

    child.on("close", (code, signal) => {
      console.log("Worker closed:", { code, signal });
    });

    child.unref(); // unlink child from parent

    return {
      pid: child.pid,
      status: "started"
    };
  };

  const job = await forkProcess({
    jobId: Date.now(),
    action: "delegate-stream",
    data: {
      input: 42,
      format: "pdf"
    }
  });

  console.log("main", "Result:", job);
};

main();
