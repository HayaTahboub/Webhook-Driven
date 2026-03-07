import {
  pgEnum,
} from "drizzle-orm/pg-core";

export const jobStatusEnum = pgEnum("job_status", ["queued", "processing", "completed", "failed", "skipped"]);

export const actionTypeEnum = pgEnum("action_type", ["transform", "filter", "http-enrichment"]);    