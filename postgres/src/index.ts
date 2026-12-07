import "dotenv/config";
import http from "http";
import app from "@src/_config/app";
import socketIo from "@src/_lib/socketio";
import { onErrorEvent, normalizePort, shutDown } from "@src/_lib/server";
import v1Routes from "@src/api/v1";
import sequelizeService from "@src/models";
import { logger } from "@src/_config/logger";
import { serverValidate } from "@src/_joiSchemas/env";
import minioService from "./_lib/minio";

// const origin = process.env.REACT_API_PORT;
// const domain = process.env.DOMAIN_URL;
// const apiPort = process.env.PORT;

const serverEnv = serverValidate.value

// Information comming from .env shall be normalized
// in that case converted to a Number.
const port = normalizePort(serverEnv.apiPort || "3000");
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
    origin: [`${serverEnv.domain}:${serverEnv.origin}`]
  }
});

sequelizeService.sync();
minioService.sync()


app.use(v1Routes(io));

server.listen(port);

// - EACCES - Require elevated chmod privileges
// - EADDRINUSE - Port already in use
// - ENOENT - Files no directory not found
server.on("error", (error: Error) => {
  onErrorEvent(error, serverEnv.apiPort);
});

server.on("listening", () => {
  const servAddr = server.address();
  if (servAddr) {
    const servAddrObject =
      typeof servAddr === "object" ? { port: servAddr.port, host: servAddr.address } : servAddr;
    logger.info(
      {
        host: typeof servAddrObject === "object" && servAddrObject.host,
        port: typeof servAddrObject === "object" && servAddrObject.port,
        environment: process.env.NODE_ENV,
        nodeVersion: process.version
      },
      `Server started ${serverEnv.apiPort}`
    );
  }
});

process.on("SIGTERM", (signal) => {
  shutDown(signal, server);
});

process.on("SIGINT", (signal) => {
  shutDown(signal, server);
});

process.on("uncaughtException", (error: Error) => {
  logger.fatal({ err: error }, "Uncaught exceptions");
  server.closeAllConnections();
});

export default server;
