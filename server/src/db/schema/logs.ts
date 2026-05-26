import { pgTable, uuid, text, varchar, timestamp, integer } from 'drizzle-orm/pg-core';

export const auditLogs = pgTable('audit_logs', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id'),
  action: varchar('action', { length: 100 }).notNull(),
  entity: varchar('entity', { length: 50 }),
  entityId: uuid('entity_id'),
  detail: text('detail'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const requestLogs = pgTable('request_logs', {
  id: uuid('id').defaultRandom().primaryKey(),
  method: varchar('method', { length: 10 }).notNull(),
  endpoint: text('endpoint').notNull(),
  statusCode: integer('status_code').notNull(),
  responseTime: integer('response_time').notNull(),
  ipAddress: varchar('ip_address', { length: 45 }),
  userAgent: text('user_agent'),
  logLevel: varchar('log_level', { length: 10 }).notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const errorLogs = pgTable('error_logs', {
  id: uuid('id').defaultRandom().primaryKey(),
  errorName: varchar('error_name', { length: 100 }),
  errorMessage: text('error_message'),
  stackTrace: text('stack_trace'),
  endpoint: text('endpoint'),
  method: varchar('method', { length: 10 }),
  ipAddress: varchar('ip_address', { length: 45 }),
  createdAt: timestamp('created_at').defaultNow(),
});