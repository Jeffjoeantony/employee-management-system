import type { Request, Response, NextFunction } from "express";
import { createEmployeeSchema, updateEmployeeSchema } from "../models/employee.models.ts";
import { createEmployeeService, getAllEmployeesService, getEmployeeByIdService ,updateEmployeeService, deleteEmployeeService } from "../services/employee.service.ts";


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
        const result = await getAllEmployeesService()
        res.json(result)


    } catch (error:any) {
        next(error);
    }
}

export const getEmployeeById = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const id = req.params.id as string;
        const result = await getEmployeeByIdService(id)
        res.json(result)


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