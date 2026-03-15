import { db } from "../../../database/index";
import { subscribers } from "../../../database/schema/subscribers";
import { eq } from "drizzle-orm";
import { Subscriber, CreateSubscriberBody } from "../../types/index"

export async function createSubscriber(data: CreateSubscriberBody): Promise<Subscriber>  {
  const [subscriber] = await db.insert(subscribers).values(data).returning();
  return subscriber as Subscriber;
}

export async function getSubscriberById(id: string): Promise<Subscriber > {
  const [subscriber] = await db.select().from(subscribers).where(eq(subscribers.id, id));

  return subscriber as Subscriber;
}

export async function getSubscribersByPipelineId(pipelineId: string): Promise<Subscriber[]> {
  const subscribersList = await db.select().from(subscribers).where(eq(subscribers.pipelineId, pipelineId));
  return subscribersList as Subscriber[];
}

export async function getAllSubscribers(): Promise<Subscriber[]> {
  const allSubscribers = await db.select().from(subscribers);
  return allSubscribers as Subscriber[];
}

export async function updateSubscriber(id: string, data: Partial<CreateSubscriberBody>): Promise<Subscriber > {
  const [updatedSubscriber] = await db.update(subscribers).set(data).where(eq(subscribers.id, id)).returning();
  return updatedSubscriber as Subscriber;
}

export async function deleteSubscriber(id: string): Promise<void>  {
  await db.delete(subscribers).where(eq(subscribers.id, id));
}