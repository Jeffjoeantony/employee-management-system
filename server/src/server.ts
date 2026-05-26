import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.ts";
import employeeRoutes from "./routes/employee.routes.ts"

dotenv.config();

const app = express();

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);

app.get("/", (_req, res) => {
  res.send("EMS backend running");
});

const PORT =
  process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(
    `Server running on ${PORT}`
  );
});