import type { Request, Response, NextFunction } from "express";
import { LoggingService } from "../services/logging.service.ts";

const parsePagination = (query: Request["query"]) => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  return { page, limit, offset: (page - 1) * limit };
};

const paginationError = (res: Response) =>
  res.status(400).json({
    success: false,
    message: "page and limit must be greater than 0",
  });

// GET /api/logs/requests?page=1&limit=10
export const getRequestLogs = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { page, limit, offset } = parsePagination(req.query);
    if (page < 1 || limit < 1) return paginationError(res);

    const { rows, total } = await LoggingService.getLogs(limit, offset);

    return res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: rows,
    });
  } catch (error: any) {
    next(error);
  }
};

// GET /api/logs/errors?page=1&limit=10
export const getErrorLogs = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { page, limit, offset } = parsePagination(req.query);
    if (page < 1 || limit < 1) return paginationError(res);

    const { rows, total } = await LoggingService.getErrorLogs(limit, offset);

    return res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: rows,
    });
  } catch (error: any) {
    next(error);
  }
};

// GET /api/logs/audit?page=1&limit=10
export const getAuditLogs = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { page, limit, offset } = parsePagination(req.query);
    if (page < 1 || limit < 1) return paginationError(res);

    const { rows, total } = await LoggingService.getAuditLogs(limit, offset);

    return res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: rows,
    });
  } catch (error: any) {
    next(error);
  }
};
