import { db } from "../../../database/index";
import { jobs } from "../../../database/schema/jobs";
import { Job, CreateJobBody, UpdateJobBody } from "../../types";
import { eq } from "drizzle-orm";

export async function createJob( data: CreateJobBody): Promise<Job> {
  const [job] = await db.insert(jobs).values(data).returning();
  return job as Job;
}


export async function getJobById(id: string) : Promise<Job> {
  const [job] = await db.select().from(jobs).where(eq(jobs.id, id));
  return job as Job;
}

export async function getAllJobs() : Promise<Job[]> {
  const allJobs = await db.select().from(jobs);
  return allJobs as Job[];
}

export async function updateJob(id: string, data: UpdateJobBody): Promise<Job> {
  const [updatedJob] = await db.update(jobs).set(data).where(eq(jobs.id, id)).returning();
  return updatedJob as Job;
}