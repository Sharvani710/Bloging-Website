import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/appError.js";

export function notFound(_req: Request, _res: Response, next: NextFunction) {
  next(new AppError("Route not found", 404));
}

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  const error = err instanceof AppError ? err : new AppError("Something went wrong", 500);
  const statusCode = error.statusCode || 500;
  res.status(statusCode).json({
    message: error.message,
    stack: process.env.NODE_ENV === "production" ? undefined : (err as Error)?.stack,
  });
}