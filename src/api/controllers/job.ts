import * as jobRepo from "../repositories/job";
import * as jobRepo2 from "../../worker/repositories/job";
import * as deliveryRepo from "../../worker/repositories/deliveryAttempt";

export async function getAllJobs(req: any, res: any) {
  try {
    const jobs = await jobRepo2.getAllJobs();
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve jobs" });
  }
}

export async function getJobById(req: any, res: any) {
  try {
    const job = await jobRepo2.getJobById(req.params.id);
    if (!job) return res.status(404).json({ error: "Job not found" });
    res.json(job);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve job" });
  }
}

export async function getJobAttempts(req: any, res: any) {
  try {
    const attempts = await deliveryRepo.getAttemptsByJobId(req.params.id);
    res.json(attempts);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve attempts" });
  }
}