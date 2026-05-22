import {
  pgTable,
  uuid,
  text,
  timestamp
} from "drizzle-orm/pg-core";

import { users } from "./users.ts";

export const refreshTokens = pgTable(
  "refresh_tokens",
  {
    id: uuid("id")
      .defaultRandom()
      .primaryKey(),

    userId: uuid("user_id")
      .references(() => users.id, {
        onDelete: "cascade",
      })
      .notNull(),

    token: text("token").notNull(),

    createdAt: timestamp("created_at")
      .defaultNow(),
  }
);