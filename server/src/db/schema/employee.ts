import { pgTable, uuid, varchar, integer, text, timestamp } from 'drizzle-orm/pg-core';
import { users } from './users.ts';

export const departments = pgTable('departments', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 100 }).notNull().unique(),
});

export const employees = pgTable('employees', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  departmentId: uuid('department_id').references(() => departments.id),
  profileImage: text("profile_image"),
  phone: varchar('phone', { length: 20 }),
  address: text('address'),
  salary: integer('salary').notNull().default(0),  // base salary in paise/cents
  joiningDate: timestamp('joining_date').defaultNow(),
  createdAt: timestamp('created_at').defaultNow(),
});