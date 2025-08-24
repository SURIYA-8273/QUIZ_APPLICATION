import type { Request, Response, NextFunction } from "express";
import { AppError } from "./errorHandler.js";
import STATUS_CODES from "../utils/statusCodes.js";
import { verifyToken } from "../utils/tokenManager.js";

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    throw new AppError("Token not found", STATUS_CODES.UNAUTHORIZED);
  }

  try {
    const decoded = verifyToken(token);
    (req as any).user = decoded;
    next();
  } catch {
    throw new AppError("Unauthorized", STATUS_CODES.UNAUTHORIZED);
  }
};

export const authorizeRoles = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user;
    if (!user || !roles.includes(user.role)) {
      throw new AppError("Access denied", STATUS_CODES.FORBIDDEN);
    }
    next();
  };
};
