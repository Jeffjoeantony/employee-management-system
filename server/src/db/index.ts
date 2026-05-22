import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(pool);

export * from "./schema/users.ts";
export * from "./schema/employee.ts";
export * from "./schema/attendance.ts";
export * from "./schema/salary.ts";
export * from "./schema/logs.ts";