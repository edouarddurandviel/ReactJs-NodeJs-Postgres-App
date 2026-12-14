import { getObject, statObject } from "@src/services/minio";
import { NextFunction, Request, RequestHandler, Response } from "express";
import { pipeline } from "node:stream/promises";

export const downloadImagesStream: RequestHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const imgPath = decodeURIComponent(req.query.imgPath!.toString().replace(/^"|"$/g, ""));
    const imgStream = await getObject("companies", imgPath);
    const stat = await statObject("companies", imgPath);

    res.setHeader("Content-Type", stat.metaData["content-type"] || "application/octet-stream");
    res.setHeader("Content-Length", stat.size);
    res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');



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
