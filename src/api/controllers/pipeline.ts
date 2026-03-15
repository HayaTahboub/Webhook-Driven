import * as pipelineRepo from "../repositories/pipeline";
import { Request, Response } from "express";
import { Pipeline, CreatePipelineBody } from "../../types";
import { createPipelineSchema } from "../validators/pipeline";
import z from "zod";

export async function createPipeline(req: Request, res: Response) {
  const parsed = createPipelineSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({error: z.treeifyError(parsed.error) });
  }
  try {
    const pipeline = await pipelineRepo.createPipeline(parsed.data);
    res.status(201).json(pipeline);
  } catch (error) {
    res.status(500).json({ error: "Failed to create pipeline" });
  }
}

export async function getPipelineById(req: Request, res: Response) {
  try {
    const pipeline: Pipeline = await pipelineRepo.getPipelineById(req.params.id as string);
    if (!pipeline) {
      return res.status(404).json({ error: "Pipeline not found" });  // ← this check
    }
    res.json(pipeline);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve pipeline" });
  }
}

export async function getAllPipelines(req: Request, res: Response) {
  try {
    const pipelines: Pipeline[] = await pipelineRepo.getAllPipelines();
    res.json(pipelines);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve pipelines" });
  }
}

export async function updatePipeline(req: Request, res: Response) {
  try {
    const body: Partial<CreatePipelineBody> = req.body;
    const updatedPipeline: Pipeline = await pipelineRepo.updatePipeline(req.params.id as string, body);
    if (updatedPipeline) {
      res.json(updatedPipeline);
    } else {
      res.status(404).json({ error: "Pipeline not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to update pipeline" });
  }
}

export async function deletePipeline(req: Request, res: Response) {
  try {
    await pipelineRepo.deletePipeline(req.params.id as string);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: "Failed to delete pipeline" });
  }
}