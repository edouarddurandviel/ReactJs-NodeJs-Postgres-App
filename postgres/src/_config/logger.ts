import { isEnv } from "@src/_utils/isEnv";
import pino from "pino/pino.js";

export const logger = pino({
  level: "debug",

  redact: {
    paths: [
      "req.headers.authorization",
      "req.headers.cookie",
      'res.headers["set-cookie"]',
      "*.password",
      "*.token",
      "*.accessToken",
      "*.refreshToken"
    ],
    censor: "[REDACTED]"
  },

  ...(isEnv("development") && {
    transport: {
      target: "pino-pretty",
      options: {
        colorize: true,
        translateTime: "SYS:standard",
        ignore: "pid,hostname"
      }
    }
  })
});
