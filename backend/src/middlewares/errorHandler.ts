import type { Request, Response, NextFunction } from "express";
import STATUS_CODES from "../utils/statusCodes.js";

export class AppError extends Error {
  statusCode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}

export const globalErrorHandler = (
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const status = err.statusCode || STATUS_CODES.INTERNAL_ERROR;
  const message = err.message || "Internal server error";

  res.status(status).json({
    success: false,
    message,
  });
};
