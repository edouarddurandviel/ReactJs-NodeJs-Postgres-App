import express, { type Response } from "express";
import appRoutes from "../controllers";
import { Server } from "socket.io";

export default (io: Server) => {
  const app = express.Router({
    mergeParams: false,
    caseSensitive: true,
    strict: true
  });

  app.use("/api/v1", appRoutes());

  // health check route
  // app.get("/api/v1", (req, res: Response) => {
  //   res.status(200).json({
  //     success: true,
  //     message: "API V1 is healthy",
  //     timestamp: new Date().toISOString(),
  //     uptime: process.uptime()
  //   });
  // });

  return app;
};
