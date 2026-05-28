import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/appError.js";
import { verifyToken } from "../utils/jwt.js";
import { User } from "../models/User.js";

export async function protect(req: Request, _res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    throw new AppError("Not authorized", 401);
  }

  const token = authHeader.split(" ")[1];
  const payload = verifyToken(token);
  const user = await User.findById(payload.sub);

  if (!user) {
    throw new AppError("User not found", 401);
  }

  req.user = user as any;
  next();
}

export function authorizeRoles(...roles: Array<"user" | "admin">) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      throw new AppError("Forbidden", 403);
    }
    next();
  };
}