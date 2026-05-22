import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "../db/schema/employee.ts";
import dotenv from "dotenv";

dotenv.config();

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing in .env");
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

export const db = drizzle(pool, { schema });

export { pool };
export * from "../db/schema/users.ts";
export * from "../db/schema/employee.ts";
export * from "../db/schema/attendance.ts";
export * from "../db/schema/salary.ts";
export * from "../db/schema/logs.ts";
export * from "../db/schema/refreshTokens.ts";