import { db } from "../../../database/index";
import { deliveryAttempts } from "../../../database/schema/deliveryAttempts";
import { eq } from "drizzle-orm";
import { DeliveryAttempt, CreateDeliveryAttemptBody } from "../../types/index";

export async function createDeliveryAttempt(data: CreateDeliveryAttemptBody) : Promise<DeliveryAttempt> {
  const [attempt] = await db.insert(deliveryAttempts).values(data).returning();
  return attempt as DeliveryAttempt;
}

export async function getAttemptsByJobId(jobId: string) : Promise<DeliveryAttempt[]>{
  return await db.select().from(deliveryAttempts).where(eq(deliveryAttempts.jobId, jobId));
}