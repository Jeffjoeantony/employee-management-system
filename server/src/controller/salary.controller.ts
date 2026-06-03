import type {
  Request,
  Response
} from "express";

import {
  generateSalarySchema,
  paySalarySchema
} from "../models/salary.models.ts";

import {
  SalaryService
} from "../services/salary.service.ts";

export const generateSalary =
async (
  req: Request,
  res: Response
) => {

  try {

    const validated =
      generateSalarySchema.parse(
        req.body
      );

    const result =
      await SalaryService.generateSalary(
        validated.employeeId,
        validated.month,
        validated.bonus,
        validated.deductions
      );

    return res.status(201).json({
      success: true,
      message:
        "Salary generated successfully",
      data: result,
    });

  } catch (error: any) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllSalary =
async (
  req: Request,
  res: Response
) => {

  try {

    const result =
      await SalaryService.getAllSalary();

    return res.status(200).json({
      success: true,
      data: result,
    });

  } catch (error: any) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getEmployeeSalary =
async (
  req: Request,
  res: Response
) => {

  try {

    const result =
      await SalaryService.getEmployeeSalary(
        req.params.employeeId
      );

    return res.status(200).json({
      success: true,
      data: result,
    });

  } catch (error: any) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const markSalaryPaid =
async (
  req: Request,
  res: Response
) => {

  try {

    const validated =
      paySalarySchema.parse(
        req.body
      );

    const result =
      await SalaryService.markSalaryPaid(
        validated.salaryId
      );

    return res.status(200).json({
      success: true,
      message:
        "Salary marked as paid",
      data: result,
    });

  } catch (error: any) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};