import {db } from "../../../database/index";
import { jobs } from "../../../database/schema/jobs";
import { eq } from "drizzle-orm";

export async function getJobById(id: string) {
  const [job] = await db.select().from(jobs).where(eq(jobs.id, id));
  return job;
}

export async function getAllJobs() {
  return await db.select().from(jobs);
}

export async function updateJob(id: string, data: any) {
  const [updatedJob] = await db.update(jobs).set(data).where(eq(jobs.id, id)).returning();
  return updatedJob;
}