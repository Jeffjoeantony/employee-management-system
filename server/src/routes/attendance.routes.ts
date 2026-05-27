import { Router } from "express";
import {
  checkIn,
  checkOut,
  getEmployeeAttendance,
  getAllAttendance,
  manualAttendance,
  updateAttendance,
  deleteAttendance,
} from "../controller/attendance.controller.ts";

import { authMiddleware } from "../middleware/auth.middleware.ts";
import { authorize } from "../middleware/role.middleware.ts";

const router = Router();

router.post(
  "/check-in",
  authMiddleware,
  authorize(["employee", "admin"]),
  checkIn
);

// Check-out
router.post(
  "/check-out",
  authMiddleware,
  authorize(["employee", "admin"]),
  checkOut
);

router.post(
  "/manual",
  authMiddleware,
  authorize(["admin"]),
  manualAttendance
);

router.get(
  "/employee/:id",
  authMiddleware,
  authorize(["employee", "admin"]),
  getEmployeeAttendance
);

router.get(
  "/",
  authMiddleware,
  authorize(["admin"]),
  getAllAttendance
);

router.put(
  "/:id",
  authMiddleware,
  authorize(["admin"]),
  updateAttendance
);

router.delete(
  "/:id",
  authMiddleware,
  authorize(["admin"]),
  deleteAttendance
);

export default router;