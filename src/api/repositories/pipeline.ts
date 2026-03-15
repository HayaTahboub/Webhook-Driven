import { db } from "../../../database/index";
import { pipelines } from "../../../database/schema/pipelines";
import { eq } from "drizzle-orm";
import { Pipeline, CreatePipelineBody } from "../../types/index";

export async function createPipeline(data: CreatePipelineBody) : Promise<Pipeline> {
  const [pipeline] = await db.insert(pipelines).values(data).returning();
  return pipeline as Pipeline; 
}

export async function getPipelineById(id: string) : Promise<Pipeline> {
  const [pipeline] = await db.select().from(pipelines).where(eq(pipelines.id, id));

  return pipeline as Pipeline;
}

export async function getAllPipelines() : Promise<Pipeline[]> {
  const allPipelines = await db.select().from(pipelines);
  return allPipelines as Pipeline[];
}

export async function updatePipeline(id: string, data: Partial<Pipeline>) : Promise<Pipeline> {
  const [updatedPipeline] = await db.update(pipelines).set(data).where(eq(pipelines.id, id)).returning();
  return updatedPipeline as Pipeline;
}

export async function deletePipeline(id: string) : Promise<void> {
  await db.delete(pipelines).where(eq(pipelines.id, id));
}