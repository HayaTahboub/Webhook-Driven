import * as jobRepo from "../repositories/job";
import * as deliveryRepo from "../../worker/repositories/deliveryAttempt";
import { Request, Response } from "express"; 
import { Job, DeliveryAttempt } from "../../types";

export async function getAllJobs(req: Request, res: Response) {
  try {
    const jobs : Job[] = await jobRepo.getAllJobs();
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve jobs" });
  }
}

export async function getJobById(req: Request, res: Response) {
  try {
    const job: Job = await jobRepo.getJobById(req.params.id as string);
    if (!job) return res.status(404).json({ error: "Job not found" });
    res.json(job);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve job" });
  }
}

export async function getJobAttempts(req: Request, res: Response) {
  try {
    const attempts : DeliveryAttempt[] = await deliveryRepo.getAttemptsByJobId(req.params.id as string);
    res.json(attempts);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve attempts" });
  }
}