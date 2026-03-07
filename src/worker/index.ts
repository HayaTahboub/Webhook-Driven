import dotenv from "dotenv";
import { consumeJob } from '../lib/rabbitmq';
import { ProcessorFactory } from './processors/ProcessorFactory';
import { getSubscribersByPipelineId } from "../api/repositories/subscriber";
import { deliverToSubscribers } from "./services/delivery";
import * as jobRepo from './repositories/job';

dotenv.config();

console.log("Worker Service Running");
consumeJob(async (msg: any) => {
  const job = await jobRepo.getJobById(msg.jobId);
  if (!job) {
    console.error(`Job ${msg.jobId} not found`);
    return;
  }

  await jobRepo.updateJob(msg.jobId, { status: "processing" });

  try {
    let result = job.payload;

    // loop through all processors in order
    for (const processor of msg.actionTypes) {
      const p = ProcessorFactory.create(processor.type);
      result = await p.execute(result, processor.config);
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