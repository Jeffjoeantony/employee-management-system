import type {
  Request,
  Response,
  NextFunction
} from "express";

import logger from "../clients/logger.ts";
import { LoggingService } from "../services/logging.service.ts";

const requestLogger = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const startTime = Date.now();

  res.on("finish", () => {
    const responseTime =
      Date.now() - startTime;

    const statusCode = res.statusCode;

    const logLevel =
      statusCode >= 500
        ? "error"
        : statusCode >= 400
        ? "warn"
        : "info";

    const ipAddress =
      (
        req.headers["x-forwarded-for"] as string
      )
        ?.split(",")[0]
        ?.trim() ||
      req.ip ||
      "unknown";

    const userAgent =
      req.headers["user-agent"] ||
      "unknown";

    logger.log({
      level: logLevel,
      message: `${req.method} ${req.originalUrl}`,
      statusCode,
      responseTime,
      ipAddress,
      userAgent
    });

    LoggingService.insertRequestLog(
      req.method,
      req.originalUrl,
      statusCode,
      responseTime,
      ipAddress,
      userAgent,
      logLevel
    ).catch(() => {
      logger.error("Request log DB insert failed");
    });
  });

  next();
};

export default requestLogger;