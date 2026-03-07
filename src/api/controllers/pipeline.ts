import * as pipelineRepo from "../repositories/pipeline";

export async function createPipeline(req: any, res: any) {
  try {
    const pipeline = await pipelineRepo.createPipeline(req.body);
    res.status(201).json(pipeline);
  } catch (error) {
    res.status(500).json({ error: "Failed to create pipeline" });
  }
}

export async function getPipelineById(req: any, res: any) {
  try {
    const pipeline = await pipelineRepo.getPipelineById(req.params.id);
    if (!pipeline) {
      return res.status(404).json({ error: "Pipeline not found" });  // ← this check
    }
    res.json(pipeline);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve pipeline" });
  }
}

export async function getAllPipelines(req: any, res: any) {
  try {
    const pipelines = await pipelineRepo.getAllPipelines();
    res.json(pipelines);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve pipelines" });
  }
}

export async function updatePipeline(req: any, res: any) {
  try {
    const updatedPipeline = await pipelineRepo.updatePipeline(req.params.id, req.body);
    if (updatedPipeline) {
      res.json(updatedPipeline);
    } else {
      res.status(404).json({ error: "Pipeline not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to update pipeline" });
  }
}

export async function deletePipeline(req: any, res: any) {
  try {
    await pipelineRepo.deletePipeline(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: "Failed to delete pipeline" });
  }
}