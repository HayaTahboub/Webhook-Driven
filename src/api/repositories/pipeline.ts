import { db } from "../../../database/index";
import { pipelines } from "../../../database/schema/pipelines";
import { eq } from "drizzle-orm";
import { createPipelineSchema } from "../validators/pipeline";
import { z } from "zod";

export async function createPipeline(data: any) {
  const parsed = createPipelineSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error(JSON.stringify(z.treeifyError(parsed.error)));
  }
  const [pipeline] = await db.insert(pipelines).values(data).returning();
  return pipeline;
}

export async function getPipelineById(id: string) {
  const [pipeline] = await db.select().from(pipelines).where(eq(pipelines.id, id));

  return pipeline;
}

export async function getAllPipelines() {
  const allPipelines = await db.select().from(pipelines);
  return allPipelines;
}

export async function updatePipeline(id: string, data: any) {
  const [updatedPipeline] = await db.update(pipelines).set(data).where(eq(pipelines.id, id)).returning();
  return updatedPipeline;
}

export async function deletePipeline(id: string) {
  await db.delete(pipelines).where(eq(pipelines.id, id));
}