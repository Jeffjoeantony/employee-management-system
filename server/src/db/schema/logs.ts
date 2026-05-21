import { pgTable, uuid, text, varchar, timestamp } from 'drizzle-orm/pg-core';

export const auditLogs = pgTable('audit_logs', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id'),
  action: varchar('action', { length: 100 }).notNull(),
  entity: varchar('entity', { length: 50 }),
  entityId: uuid('entity_id'),
  detail: text('detail'),
  createdAt: timestamp('created_at').defaultNow(),
});