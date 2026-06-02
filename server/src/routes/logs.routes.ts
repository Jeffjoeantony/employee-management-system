import { Router } from "express";
import {
  getRequestLogs,
  getErrorLogs,
  getAuditLogs,
} from "../controller/logs.controller.ts";

const router = Router();

// GET /api/logs/requests?page=1&limit=10
router.get("/requests", getRequestLogs);

// GET /api/logs/errors?page=1&limit=10
router.get("/errors", getErrorLogs);

// GET /api/logs/audit?page=1&limit=10
router.get("/audit", getAuditLogs);

export default router;
