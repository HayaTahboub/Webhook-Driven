import { db } from "../../../database/index";
import { deliveryAttempts } from "../../../database/schema/deliveryAttempts";
import { eq } from "drizzle-orm";

export async function createDeliveryAttempt(data: any) {
  const [attempt] = await db.insert(deliveryAttempts).values(data).returning();
  return attempt;
}

export async function getAttemptsByJobId(jobId: string) {
  return await db.select().from(deliveryAttempts).where(eq(deliveryAttempts.jobId, jobId));
}