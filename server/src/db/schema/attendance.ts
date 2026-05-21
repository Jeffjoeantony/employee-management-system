import { pgTable, uuid, date, time, pgEnum } from 'drizzle-orm/pg-core';
import { employees } from './employee.ts';

export const statusEnum = pgEnum('attendance_status', ['present', 'absent', 'late', 'half_day']);

export const attendance = pgTable('attendance', {
  id: uuid('id').defaultRandom().primaryKey(),
  employeeId: uuid('employee_id').references(() => employees.id, { onDelete: 'cascade' }).notNull(),
  date: date('date').notNull(),
  checkIn: time('check_in'),
  checkOut: time('check_out'),
  status: statusEnum('status').default('present'),
});