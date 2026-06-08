import type {
  Request,
  Response,
  NextFunction
} from "express";

import logger from "../clients/logger.ts";
import { LoggingService } from "../services/logging.service.ts";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  const ipAddress =
    (
      req.headers["x-forwarded-for"] as string
    )
      ?.split(",")[0]
      ?.trim() ||
    req.ip ||
    "unknown";

  logger.error({
    message: err.message,
    stack: err.stack,
    endpoint: req.originalUrl,
    method: req.method
  });

  LoggingService.insertErrorLog(
    err.name || "Error",
    err.message || "Unknown error",
    err.stack || "",
    req.originalUrl,
    req.method,
    ipAddress
  ).catch(() => {
    logger.error("Error log DB insert failed");
  });

  const detail = err.cause?.message ?? err.detail ?? null;

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal server error",
    ...(detail && { detail }),
  });
};