import type { Request, Response, NextFunction } from "express";
import { createEmployeeSchema, updateEmployeeSchema } from "../models/employee.models.ts";
import { createEmployeeService, getEmployeeByIdService, updateEmployeeService, deleteEmployeeService } from "../services/employee.service.ts";
import { db, employees } from "../db/index.ts";
import { count } from "drizzle-orm";

export const createEmployee = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const validated = createEmployeeSchema.parse(req.body)

        const result = await createEmployeeService(validated)

        res.status(201).json({
            message: "Employee created Successfully",
            employee: result
        })

    } catch (error:any) {
        next(error);
    }
}

export const getAllEmployees = async(req: Request, res: Response, next: NextFunction) => {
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

        const data = await db
            .select()
            .from(employees)
            .limit(limit)
            .offset(offset);

        const totalResult = await db
            .select({ total: count() })
            .from(employees);

        const total = totalResult[0]?.total ?? 0;

        res.status(200).json({
            success: true,
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
            data,
        });

    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const getEmployeeById = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const id = req.params.id as string;
        const result = await getEmployeeByIdService(id);
        res.json(result);

    } catch (error: any) {
        next(error);
    }
}

export const updateEmployee =
  async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const validated =
        updateEmployeeSchema.parse(
          req.body
        );

      const id = req.params.id as string;
      const result =
        await updateEmployeeService(
          id,
          validated
        );

      res.json({
        message:
          "Employee updated successfully",
        employee: result,
      });

    } catch (error: any) {
      next(error);
    }
  };

export const deleteEmployee =
  async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const id = req.params.id as string;
      const result =
        await deleteEmployeeService(
          id
        );

      res.json(result);

    } catch (error: any) {
      next(error);
    }
  };