import type { Request, Response } from "express";
import { createEmployeeSchema, updateEmployeeSchema } from "../models/employee.models.ts";
import { createEmployeeService, getAllEmployeesService, getEmployeeByIdService ,updateEmployeeService, deleteEmployeeService } from "../services/employee.service.ts";


export const createEmployee = async(req: Request, res: Response) => {
    try {
        const validated = createEmployeeSchema.parse(req.body)

        const result = await createEmployeeService(validated)

        res.status(201).json({
            message: "Employee created Successfully",
            employee: result
        })

    } catch (error:any) {
        res.status(400).json({
            message: error.message,
        })
    }
}

export const getAllEmployees = async(req: Request, res: Response) => {
    try {
        const result = await getAllEmployeesService()
        res.json(result)


    } catch (error:any) {
        res.status(400).json({
            message: error.message
        })
    }
}

export const getEmployeeById = async(req: Request, res: Response) => {
    try {
        const result = await getEmployeeByIdService(req.params.id)
        res.json(result)


    } catch (error: any) {
        res.status(400).json({
            message: error.message
        })
    }
}

export const updateEmployee =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const validated =
        updateEmployeeSchema.parse(
          req.body
        );

      const result =
        await updateEmployeeService(
          req.params.id,
          validated
        );

      res.json({
        message:
          "Employee updated successfully",
        employee: result,
      });

    } catch (error: any) {
      res.status(400).json({
        message: error.message,
      });
    }
  };

export const deleteEmployee =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const result =
        await deleteEmployeeService(
          req.params.id
        );

      res.json(result);

    } catch (error: any) {
      res.status(404).json({
        message: error.message,
      });
    }
  };