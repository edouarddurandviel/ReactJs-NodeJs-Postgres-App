const { fork } = require("node:child_process");
const path = require("node:path");
const { createServer } = require("node:net");

// each process has its own address space.
// first step configuration main app: node --max-old-space-size=4096 app.js - 4GB

// Starts another Node.js process.
// Automatically establishes an IPC channel.
// Supports child.send() and process.on('message').
// Useful for Node.js worker processes.

const main = () => {
  // creates a new node process
  const child = fork(path.join(__dirname, "workers", "workerFork.js"), [], {
    execArgv: [
      "--max-old-space-size=2048" // own at 2GB
    ],
    detached: true,
    stdio: ["ignore", "pipe", "pipe", "ipc"]
  });

  // Logs worker
  child.stdout.on("data", data => {
    console.log("[WORKER]", data.toString().trim());
  });

  child.stderr.on("data", data => {
    console.error("[WORKER ERROR]", data.toString().trim());
  });

  // IPC
  child.on("message", message => {
    console.log("[WORKER MESSAGE]", message);
  });

  child.on("error", error => {
    console.error("[WORKER ERROR]", error);
  });

  child.on("exit", (code, signal) => {
    console.log("[WORKER EXIT]", code, signal);

    if (server?.listening) {
      server.close(() => {
        console.log("[PARENT]", "TCP server closed");
      });
    }
  });

  child.on("close", (code, signal) => {
    console.log("[WORKER CLOSE]", { code, signal });
  });

  // Serveur TCP
  const SECRET = process.env.TCP_SECRET || "df5464dfqd54f6";
  const server = createServer(socket => {
    socket.on("data", chunk => {
      if (chunk.toString() === SECRET) {
        socket.destroy();
        return;
      }
    });

    console.log("[PARENT]", "Connection received");
    socket.end("handled by parent");
  });

  server.on("error", error => {
    console.error("[TCP SERVER ERROR]", error);
  });

  server.listen(
    {
      port: 1337,
      host: "127.0.0.1", // privé
      exclusive: true
    },
    () => {
      console.log("[PARENT]", "TCP listening on 1337");

      // Transfert du handle TCP
      child.send(
        { action: "server" },
        server,
        {
          keepOpen: false
        },
        error => {
          if (error) {
            console.error("[IPC SEND ERROR]", error);
            server.close();
            return;
          }

          console.log("[PARENT]", "TCP handle transferred");

          // Démarrage après transfert
          child.send({ action: "start" });
        }
      );
    }
  );

  child.unref();
};

main();
