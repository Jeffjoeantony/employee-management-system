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

export const checkIn = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const validated = checkInSchema.parse(req.body);
    const result = await checkInService(validated.employeeId);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

export const checkOut = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const validated = checkOutSchema.parse(req.body);
    const result = await checkOutService(validated.employeeId);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

export const getAllAttendance = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await getAllAttendanceService();
    res.json(result);
  } catch (err) {
    next(err);
  }
};

export const getEmployeeAttendance = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await getEmployeeAttendanceService(req.params.id);
    res.json(result);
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
