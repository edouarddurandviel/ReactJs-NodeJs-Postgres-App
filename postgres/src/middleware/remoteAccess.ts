import {} from "express";
import cors from "cors";
import config from "../_config/config";



export const remoteAccessCors = () => cors({
  origin: (origin: any, callback: any) => {
    const whitelist = config.remote.domains;
    if (whitelist && whitelist.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET"],
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization"],
  maxAge: 3600
});

export const imagesAccessCors = () => cors({
  origin: (origin: any, callback: any) => {
    const authDomains = config.downloads.domains;
    if (authDomains && authDomains.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET"],
  credentials: true,
  maxAge: 3600
});

