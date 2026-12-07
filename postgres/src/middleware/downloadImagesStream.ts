import { getObject, statObject } from "@src/services/minio";
import { NextFunction, Request, RequestHandler, Response } from "express";
import { pipeline } from "node:stream/promises";

export const downloadImagesStream: RequestHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const path = req.params.imgPath as string;
    const imgStream = await getObject("companies", path);
    const stat = await statObject("companies", path);

    res.setHeader("Content-Type", stat.metaData["content-type"] || "application/octet-stream");
    res.setHeader("Content-Length", stat.size);
    res.setHeader("Cache-Control", "public, max-age=86400");

    await pipeline(imgStream, res);
  } catch (err: any) {
    if (!res.headersSent) {
      next(err);
    } else {
      res.destroy();
    }
  }
  next();
};
