import { z } from "zod";

export const checkInSchema = z.object({
  employeeId: z.string().uuid("Invalid employee ID")
});

export const checkOutSchema = z.object({
  employeeId: z.string().uuid("Invalid employee ID")
});

export const manualAttendanceSchema = z.object({
  employeeId: z.string().uuid(),
  date: z.string(),
  status: z.enum(["present", "absent", "late", "half_day"])
});