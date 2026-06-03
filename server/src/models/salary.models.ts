import { z } from "zod";

export const generateSalarySchema =
  z.object({
    employeeId: z.string().uuid(),
    month: z.string(),
    bonus: z.number().optional(),
    deductions: z.number().optional(),
  });

export const paySalarySchema =
  z.object({
    salaryId: z.string().uuid(),
  });