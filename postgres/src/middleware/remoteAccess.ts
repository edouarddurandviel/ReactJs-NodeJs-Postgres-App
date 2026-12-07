import {} from "express";
import cors from "cors";
import config from "../_config/config";

export const remoteAccessCors = () =>
  cors({
    origin: (origin: any, cb) => {
      const whitelist = config.remote.domains;
      if (whitelist && whitelist.includes(origin)) {
        cb(null, true);
      } else {
        cb(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET"],
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
    maxAge: 3600
  });

export const imagesAccessCors = () =>
  cors({
    origin: (origin: any, cb) => {
      const authDomains = config.downloads.domains;
      if (authDomains && authDomains.includes(origin)) {
        cb(null, true);
      } else {
        cb(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET"],
    credentials: true,
    maxAge: 3600
  });
