import { pgTable, uuid, integer, varchar, timestamp, pgEnum } from 'drizzle-orm/pg-core';
import { employees } from './employee.ts';

export const payStatusEnum = pgEnum('pay_status', ['pending', 'paid']);

export const salaryRecords = pgTable('salary_records', {
  id: uuid('id').defaultRandom().primaryKey(),
  employeeId: uuid('employee_id').references(() => employees.id, { onDelete: 'cascade' }).notNull(),
  month: varchar('month', { length: 7 }).notNull(), // e.g. "2025-05"
  baseSalary: integer('base_salary').notNull(),
  bonus: integer('bonus').default(0),
  deductions: integer('deductions').default(0),
  net: integer('net').notNull(),    
  status: payStatusEnum('status').default('pending'),
  paidAt: timestamp('paid_at'),
  createdAt: timestamp('created_at').defaultNow(),
});