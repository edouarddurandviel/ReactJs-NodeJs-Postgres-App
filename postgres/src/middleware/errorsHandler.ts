import { ErrorRequestHandler, NextFunction, Request, Response } from "express";

export const errorsHandler: ErrorRequestHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    err: true,
    status: statusCode,
    message: err.message,
    ...(err.name && { name: err.name })
  });
};
