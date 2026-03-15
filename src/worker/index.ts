import dotenv from "dotenv";
import { consumeJob } from '../lib/rabbitmq';
import { ProcessorFactory } from './processors/ProcessorFactory';
import { getSubscribersByPipelineId } from "../api/repositories/subscriber";
import { deliverToSubscribers } from "./services/delivery";
import * as jobRepo from '../api/repositories/job';
import { JobMessage, Job, ProcessorStep } from "../types";

dotenv.config();

console.log("Worker Service Running");
consumeJob(async (msg: JobMessage): Promise<void> => {
  const job: Job = await jobRepo.getJobById(msg.jobId);
  if (!job) {
    console.error(`Job ${msg.jobId} not found`);
    return;
  }

  await jobRepo.updateJob(msg.jobId, { status: "processing" });

  try {
    let result: Record<string, any> = job.payload;

    // loop through all processors in order
    for (const processorStep of msg.actionTypes as ProcessorStep[]) {
      const p = ProcessorFactory.create(processorStep.type);
      result = await p.execute(result, processorStep.config);
    }

    await jobRepo.updateJob(job.id, {
      status: "completed",
      result,
      processedAt: new Date(),
    });

    const subscribers = await getSubscribersByPipelineId(job.pipelineId);
    await deliverToSubscribers(job.id, subscribers, result);

    console.log("Job completed:", job.id);
  } catch (error: any) {
    const isFilterFail = error.message === "Filter condition failed";

    await jobRepo.updateJob(job.id, {
      status: isFilterFail ? "skipped" : "failed",
      errorMessage: error.message,
      processedAt: new Date(),
    });
  }
});