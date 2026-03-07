import {
  pgTable,
  uuid,
  jsonb,
  text,
  timestamp,
  pgEnum,
} from "drizzle-orm/pg-core";
import { jobStatusEnum } from "./enums";
import { pipelines } from "./pipelines";


export const jobs = pgTable("jobs", {
  id: uuid("id").primaryKey().defaultRandom(),
  pipelineId: uuid("pipeline_id").notNull().references(() => pipelines.id, { onDelete: "cascade" }),
  payload: jsonb("payload").notNull(),
  status: jobStatusEnum("status").notNull().default("queued"),
  result: jsonb("result"),
  errorMessage: text("error_message"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  processedAt: timestamp("processed_at"),
});