export class CustomError extends Error {
  statusCode;
  isOperational;

  constructor(message: string, statusCode = 500) {
    super(message);
    this.name = new.target.name;
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace?.(this, new.target);
  }
}
