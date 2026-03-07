import { z } from "zod";

export const createSubscriberSchema = z.object({
  pipelineId: z.uuid("Invalid pipeline ID"),
  targetUrl: z.url("Invalid URL")
});