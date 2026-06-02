import type { Request, Response, NextFunction } from "express";
import {
  checkInSchema,
  checkOutSchema,
  manualAttendanceSchema,
} from "../models/attendance.models.ts";
import {
  checkInService,
  checkOutService,
  getAllAttendanceService,
  getEmployeeAttendanceService,
  manualAttendanceService,
  updateAttendanceService,
  deleteAttendanceService,
} from "../services/attendance.service.ts";

export const checkIn = async (  req: Request,  res: Response,  next: NextFunction) => {
  try {
    const validated = checkInSchema.parse(req.body);
    const result = await checkInService(validated.employeeId);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

export const checkOut = async ( req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = checkOutSchema.parse(req.body);
    const result = await checkOutService(validated.employeeId);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

export const getAllAttendance = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    if (page < 1 || limit < 1) {
      return res.status(400).json({
        success: false,
        message: "page and limit must be greater than 0",
      });
    }

    const offset = (page - 1) * limit;
    const { rows, total } = await getAllAttendanceService(limit, offset);

    return res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: rows,
    });

  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getEmployeeAttendance = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const employeeId = req.params.id;
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    if (page < 1 || limit < 1) {
      return res.status(400).json({
        success: false,
        message: "page and limit must be greater than 0",
      });
    }

    const offset = (page - 1) * limit;
    const { rows, total } = await getEmployeeAttendanceService(employeeId, limit, offset);

    return res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: rows,
    });

  } catch (err) {
    next(err);
  }
};

export const manualAttendance = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const validated = manualAttendanceSchema.parse(req.body);
    const result = await manualAttendanceService(
      validated.employeeId,
      validated.date,
      validated.status
    );
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

export const updateAttendance = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await updateAttendanceService(req.params.id, req.body);
    res.json({ message: "Attendance updated successfully", record: result });
  } catch (err) {
    next(err);
  }
};

export const deleteAttendance = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await deleteAttendanceService(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
};
