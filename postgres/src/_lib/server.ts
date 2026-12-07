import { logger } from "@src/_config/logger";
import { Server } from "http";
import Joi from "joi";
import { UniqueConstraintError, ValidationError } from "sequelize";
import { closeSequelizeConnection } from "./sequelize/sequelize";

export const handleErrors = (res: any, err: any) => {
  if (err instanceof ValidationError) {
    return res.status(400).json({
      success: false,
      statusCode: 400,
      type: "Database validation",
      errors: err.errors.map(e => ({
        field: e.path,
        message: e.message
      })),
      name: "ValidationError"
    });
  } else if (err instanceof UniqueConstraintError) {
    return res.status(400).json({
      success: false,
      statusCode: 400,
      type: "Duplicate value",
      errors: err.errors.map(e => e.message),
      name: "UniqueConstraintError"
    });
  } else if (err instanceof Joi.ValidationError) {
    return res.status(400).json({
      success: false,
      statusCode: 400,
      type: "Data validation",
      errors: err.message,
      name: "Joi.ValidationError"
    });
  } else {
    const statusCode =
      Number.isInteger(err.statusCode) && err.statusCode >= 400 && err.statusCode <= 599
        ? err.statusCode
        : 500;

    return res.status(statusCode).json({
      success: false,
      statusCode: statusCode,
      type: "Internal",
      error: err.message,
      ...(err.name && { name: err.name })
    });
  }
};

export const handleError = async (res: any, error: any) => {
  const statusCode =
    Number.isInteger(error.statusCode) && error.statusCode >= 400 && error.statusCode <= 599
      ? error.statusCode
      : 500;

  res.status(statusCode).json({
    success: false,
    message: error.message || "Internal Server Error"
  });
};

// Normalize .env port into a number, string, or false
export const normalizePort = (portValue: string) => {
  const port = Number(portValue);

  if (isNaN(port)) {
    return portValue;
  }

  if (port >= 0) {
    return port;
  }

  return false;
};

// Event listener for HTTP server "error" event
export const onErrorEvent = (error: NodeJS.ErrnoException, port: number | string | false) => {
  if (error.syscall !== "listen") {
    throw error;
  }

  // logger file logs
  logger.fatal({ err: error }, "HTTP server error");

  // Error messages
  switch (error.code && port) {
    case "EACCES":
      throw new Error(`For port ${port} - permission denied: requires elevated chmod privileges`);

    case "ENOENT":
      throw new Error(`For port ${port} - File or directory not found`);

    case "EADDRINUSE":
      throw new Error(`Port address ${port}: already in use`);

    default:
      throw error;
  }
};

// Websocket emit instruction only
// if response statusCode
// is in between 500 and 599
export const noServerError = (
  statusCode: number,
  start: number = 500,
  stop: number = 599,
  step = 1
): Boolean => {
  const codes = Array.from(
    {
      length: Math.floor((stop - start) / step) + 1
    },
    (_, i) => start + i * step
  );
  return !codes.includes(statusCode);
};

export const shutDown = (signal: string, server: Server) => {
  logger.info({ signal }, "Starting gracefull shutdown");
  const timeOutExit = setTimeout(async () => {
    logger.fatal("Graceful shutdown timed out");

    // ressources connections
    /////////////////////////
    await closeSequelizeConnection();
    server.closeAllConnections();
    server.closeIdleConnections();
  }, server.headersTimeout);

  timeOutExit.unref();

  server.close(async (error: any) => {
    clearTimeout(timeOutExit);
    if (error) {
      logger.error({ err: error }, "Server shutdown failed");
      process.exitCode = 1;
      return;
    }

    logger.info("HTTP server closed");
  });
};
