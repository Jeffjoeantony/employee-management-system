import express from "express";
import dotenv from "dotenv";
import path from "path";
import authRoutes from "./routes/auth.routes.ts";
import employeeRoutes from "./routes/employee.routes.ts";
import logger from "./clients/logger.ts";
import requestLogger from "./middleware/requestLogger.middleware.ts";
import { errorHandler } from "./middleware/errorLogger.middleware.ts";
import attendanceRoutes from "./routes/attendance.routes.ts";
import logsRoutes from "./routes/logs.routes.ts";
import uploadRoutes from "./routes/upload.routes.ts";
import salaryRoutes from "./routes/salary.routes.ts"
import rateLimit from "express-rate-limit";

dotenv.config();

const app = express();

app.use(express.json());
app.use(requestLogger);

// Serve uploaded files as static assets: GET /uploads/<filename>
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/logs", logsRoutes);
app.use("/api/upload", uploadRoutes);

app.use("/api/salary", salaryRoutes)

app.get("/", (_req, res) => {
  res.send("EMS backend running");
});

app.get("/test-error", (_req, _res) => {
  throw new Error("Test server crash");
});

app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  logger.info(`Server running on ${PORT}`);
});
