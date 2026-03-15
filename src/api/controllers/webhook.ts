import * as jobRepo from "../repositories/job";
import { getPipelineById } from "../repositories/pipeline";
import{publishJob} from "../../lib/rabbitmq"
import { Request, Response } from "express";
import { CreateJobBody, JobMessage } from "../../types";

export async function handleWebhook(req: Request, res: Response) {
  const pipelineId  = req.params.pipelineId;
  const payload: Record<string, any> = req.body;



  try {
    const pipeline = await getPipelineById(pipelineId as string);
    if (!pipeline) {
      return res.status(404).json({ error: "Pipeline not found" });
    }
    const job = await jobRepo.createJob({pipelineId, payload, status: 'queued'} as CreateJobBody);
    
 
    await publishJob({
      jobId: job.id,
      pipelineId: pipeline.id,
      actionTypes: pipeline.processors,
      payload
    } as JobMessage);

    res.status(202).json({ jobId: job.id });
  } catch (err) {
    console.error("Webhook error:", err);
    res.status(500).json({ error: "Failed to create job" });
  }
}