import * as jobRepo from "../repositories/job";
import { getPipelineById } from "../repositories/pipeline";
import{publishJob} from "../../lib/rabbitmq"


export async function handleWebhook(req: any, res: any) {
  const { pipelineId } = req.params;
  const payload = req.body;



  try {
    const pipeline = await getPipelineById(pipelineId);
    if (!pipeline) {
      return res.status(404).json({ error: "Pipeline not found" });
    }
    const job = await jobRepo.createJob({pipelineId, payload, status: 'queued'});
    
 
    await publishJob({
      jobId: job.id,
      pipelineId: pipeline.id,
      actionTypes: pipeline.processors,
      payload
    });

    res.status(202).json({ jobId: job.id });
  } catch (err) {
    res.status(500).json({ error: "Failed to create job" });
  }
}