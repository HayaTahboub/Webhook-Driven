import { db } from "../../../database/index";
import { subscribers } from "../../../database/schema/subscribers";
import { eq } from "drizzle-orm";
import {createSubscriberSchema} from "../validators/subscriber";
import { z } from "zod";

export async function createSubscriber(data: any) {
  const parsed = createSubscriberSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error(JSON.stringify(z.treeifyError(parsed.error) ));
  }

  const [subscriber] = await db.insert(subscribers).values(data).returning();
  return subscriber;
}

export async function getSubscriberById(id: string) {
  const subscriber = await db.select().from(subscribers).where(eq(subscribers.id, id));

  return subscriber[0];
}

export async function getSubscribersByPipelineId(pipelineId: string) {
  const subscribersList = await db.select().from(subscribers).where(eq(subscribers.pipelineId, pipelineId));
  return subscribersList;
}

export async function getAllSubscribers() {
  const allSubscribers = await db.select().from(subscribers);
  return allSubscribers;
}

export async function updateSubscriber(id: string, data: any) {
  const [updatedSubscriber] = await db.update(subscribers).set(data).where(eq(subscribers.id, id)).returning();
  return updatedSubscriber;
}

export async function deleteSubscriber(id: string) {
  await db.delete(subscribers).where(eq(subscribers.id, id));
}