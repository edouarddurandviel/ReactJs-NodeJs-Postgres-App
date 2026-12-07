let sharedServer = null;
let started = false;

process.on("message", (message, handle) => {
  if (message.action === "server") {
    sharedServer = handle;

    console.log("TCP server received");

    sharedServer.on("connection", socket => {
      console.log("Connection handled");
      socket.end("handled by worker");
    });

    if (started) execute();
  }

  if (message.action === "start") {
    started = true;

    if (sharedServer) execute();
  }
});

async function execute() {
  if (execute.running) return;
  execute.running = true;

  console.log("Started");

  await new Promise(resolve => setTimeout(resolve, 3000));

  console.log("Finished");

  if (process.connected) {
    process.send({
      type: "completed"
    });
  }

  if (process.connected) {
    process.send({ type: "completed" });
  }

  if (sharedServer?.listening) {
    sharedServer.close(() => {
      console.log("TCP server closed");

      if (process.connected) {
        process.disconnect();
      }
    });
  } else if (process.connected) {
    process.disconnect();
  }

  // On conserve le serveur TCP actif.
}
