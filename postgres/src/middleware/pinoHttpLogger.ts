import pinoHttp from "pino-http";
import { randomUUID } from "node:crypto";
import { logger } from "../_config/logger";

export const pinoHttpLogger = pinoHttp({
  quietReqLogger: true,
  logger,
  genReqId(req, res) {
    const requestId = req.headers["x-request-id"];

    const id =
      typeof requestId === "string" && /^[a-zA-Z0-9-]{1,64}$/.test(requestId)
        ? requestId
        : randomUUID();

    res.setHeader("x-request-id", id);

    return id;
  },

  customLogLevel(_req, res, err) {
    if (err || res.statusCode >= 500) return "error";
    if (res.statusCode >= 400) return "warn";

    return "info";
  },

  customSuccessMessage(req, res) {
    return `${req.method} ${req.url} completed`;
  },

  customErrorMessage(req, res, err) {
    return `${req.method} ${req.url} failed: ${err.message}`;
  },

  customProps(req, res) {
    return {
      requestId: req.id,
      responseStatus: res.statusCode
    };
  },

  serializers: {
    req(req: any) {
      return {
        id: req.id,
        method: req.method,
        url: req.url,
        remoteAddress: req.remoteAddress
      };
    },

    res(res: any) {
      return {
        statusCode: res.statusCode
      };
    }
  }
});
