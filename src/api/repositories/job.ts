import { db } from "../../../database/index";
import { jobs } from "../../../database/schema/jobs";
import { eq } from "drizzle-orm";


export async function createJob( data: any) {
  const [job] = await db.insert(jobs).values(data).returning();
  return job;
}
