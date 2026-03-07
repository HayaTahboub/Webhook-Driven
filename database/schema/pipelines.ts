import { pgTable, uuid, varchar, jsonb, timestamp } from "drizzle-orm/pg-core";
import { actionTypeEnum } from "./enums";

export const pipelines = pgTable("pipelines", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", { length: 255 }).notNull(),
    processors: jsonb("processors").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});  