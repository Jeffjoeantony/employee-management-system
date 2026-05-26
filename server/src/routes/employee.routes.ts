import { Router } from "express";
import {  createEmployee,  getAllEmployees,  getEmployeeById,  updateEmployee,  deleteEmployee} from "../controller/employee.controller.ts";
import {  authMiddleware} from "../middleware/auth.middleware.ts";
import {  authorize} from "../middleware/role.middleware.ts";

const router = Router();

router.post( "/", authMiddleware, authorize(["admin", "hr"]), createEmployee)

router.get("/", authMiddleware,authorize([  "admin",  "hr",  "manager"]),getAllEmployees);

router.get("/:id",authMiddleware,authorize([  "admin",  "hr",  "manager",  "employee"]),getEmployeeById);

router.patch("/:id",authMiddleware,authorize([  "admin",  "hr"]),updateEmployee);

router.delete("/:id",authMiddleware,authorize(["admin"]),deleteEmployee);

export default router;