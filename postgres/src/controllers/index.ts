import express from "express";
import UsersRoutes from "./user";
import AuthRoutes from "./auth";
import CompanyRoutes from "./company";
import RemoteRoutes from "./remote";
import { sessionToken } from "@src/middleware/sessionToken";
import { errorsHandler } from "@src/middleware/errorsHandler";

export default () => {
  const app = express.Router({
    mergeParams: false,
    caseSensitive: true,
    strict: true
  });

  app.use("/company", sessionToken, CompanyRoutes());
  app.use("/user", sessionToken, UsersRoutes());
  app.use("/auth", AuthRoutes());

  // Errors middleware and cors middleware
  // for remote access router
  app.use("/remote", errorsHandler, RemoteRoutes());

  return app;
};
