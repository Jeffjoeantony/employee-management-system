import { Router } from "express";

import {
  generateSalary,
  getAllSalary,
  getEmployeeSalary,
  markSalaryPaid
} from "../controller/salary.controller.ts";

import {
  authMiddleware
} from "../middleware/auth.middleware.ts";

import {
  authorize
} from "../middleware/role.middleware.ts";

const router = Router();

router.post(
  "/generate",
  authMiddleware,
  authorize(["admin", "hr"]),
  generateSalary
);

router.get(
  "/",
  authMiddleware,
  authorize(["admin", "hr"]),
  getAllSalary
);

router.get(
  "/employee/:employeeId",
  authMiddleware,
  authorize(["admin", "hr", "employee"]),
  getEmployeeSalary
);

router.put(
  "/pay",
  authMiddleware,
  authorize(["admin", "hr"]),
  markSalaryPaid
);

export default router;