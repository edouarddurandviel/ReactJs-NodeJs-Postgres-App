import "dotenv/config";
import http from "http";
import app from "@src/_config/app";
import socketIo from "@src/_lib/socketio";
import { onErrorEvent, shutDown } from "@src/_lib/server";
import v1Routes from "@src/api/v1";
import sequelize from "@src/models";
import minio from "@src/_lib/minio";
import { logger } from "@src/_config/logger";
import { serverValidated } from "@src/_joiSchemas/env";

const env = serverValidated.value;

// Information comming from .env shall be normalized
// Joi verification and validation.
const port = env.apiPort || "3000";
app.set("port", port);

// Create HTTP server.
const server = http.createServer(
  {
    requestTimeout: 60_000,
    headersTimeout: 15_000,
    keepAliveTimeout: 5_000
  },
  app
);

// Initialize HTTP server with Socket.IO.
const io = socketIo.init(server, {
  path: "/socket",
  cors: {
    origin: [`${env.domain}:${env.origin}`]
  }
});

sequelize.sync();
minio.sync();

app.use(v1Routes(io));

server.listen(port);

// - EACCES - Require elevated chmod privileges
// - EADDRINUSE - Port already in use
// - ENOENT - Files no directory not found
server.on("error", (error: Error) => {
  onErrorEvent(error, env.apiPort);
});

server.on("listening", () => {
  const addr = server.address();
  if (addr) {
    const servedAddrObject =
      typeof addr === "object"
        ? { port: addr.port, host: addr.address }
        : addr;
    logger.info(
      {
        host: typeof servedAddrObject === "object" && servedAddrObject.host,
        port: typeof servedAddrObject === "object" && servedAddrObject.port,
        environment: process.env.NODE_ENV,
        nodeVersion: process.version
      },
      `Server started ${env.apiPort}`
    );
  }
});

process.on("SIGTERM", signal => {
  shutDown(signal, server);
});

process.on("SIGINT", signal => {
  shutDown(signal, server);
});

process.on("uncaughtException", (error: Error) => {
  logger.fatal({ err: error }, "Uncaught exceptions");
  server.closeAllConnections();
});

export default server;
