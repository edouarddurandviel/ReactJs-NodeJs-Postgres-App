import express, { Request, Response } from "express";
import CompanyController from "@src/services/company";
import { remoteAccessCors } from "@src/middleware/remoteAccess";
import { ExtendedRequest } from "../../_interfaces/requests";

export default () => {
  const router = express.Router();

  const companyServices = new CompanyController();

  router.post("/remote/post", remoteAccessCors, async (req: ExtendedRequest, res: Response) => {
    const result = await companyServices.getCompanyLogs();

    return { err: false, data: result };
  });

  return router;
};
