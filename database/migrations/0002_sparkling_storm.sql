ALTER TABLE "pipelines" ADD COLUMN "processors" jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "pipelines" DROP COLUMN "action_type";--> statement-breakpoint
ALTER TABLE "pipelines" DROP COLUMN "config";