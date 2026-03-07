import { z } from "zod";

export const createPipelineSchema = z.object({
  name: z.string().min(1, "Name is required"),
  processors: z.array(z.object({
    type: z.enum(["transform", "filter", "http-enrichment"]),
    config: z.record(z.string(), z.any()),
  })).min(1, "At least one processor is required")
});