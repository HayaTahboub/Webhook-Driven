import * as subscriberRepo from "../repositories/subscriber";
import {getPipelineById} from "../repositories/pipeline";
import { Subscriber, CreateSubscriberBody } from "../../types";
import { Request, Response } from "express";
import { createSubscriberSchema } from "../validators/subscriber";
import z from "zod";

export async function createSubscriber(req: Request, res: Response) {
  const parsed = createSubscriberSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: z.treeifyError(parsed.error) });
  }
  try {
    const pipeline = await getPipelineById(parsed.data.pipelineId);
    if (!pipeline) {
      return res.status(404).json({ error: "Pipeline not found" });
    }
    
    const subscriber: Subscriber = await subscriberRepo.createSubscriber(parsed.data);
    res.status(201).json(subscriber);
  } catch (error) {
    res.status(500).json({ error: "Failed to create subscriber" });
  }
}

export async function getSubscriberById(req: Request, res: Response) {
  try {
    const subscriber: Subscriber = await subscriberRepo.getSubscriberById(req.params.id as string);
    if (subscriber) {
      res.json(subscriber);
    } else {
      res.status(404).json({ error: "Subscriber not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve subscriber" });
  }
}

export async function getSubscribersByPipelineId(req: Request, res: Response) {
  try {
    const subscribers: Subscriber[] = await subscriberRepo.getSubscribersByPipelineId(req.params.pipelineId as string);
    res.json(subscribers);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve subscribers" });
  }
} 


export async function getAllSubscribers(req: Request, res: Response) {
  try {
    const subscribers : Subscriber[] = await subscriberRepo.getAllSubscribers();
    res.json(subscribers);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve subscribers" });
  }
}

export async function updateSubscriber(req: Request, res: Response) {
  try {
    const body: Partial<CreateSubscriberBody> = req.body;
    const updatedSubscriber: Subscriber = await subscriberRepo.updateSubscriber(req.params.id as string, body);
    if (updatedSubscriber) {
      res.json(updatedSubscriber);
    } else {
      res.status(404).json({ error: "Subscriber not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to update subscriber" });
  }
}

export async function deleteSubscriber(req: Request, res: Response) {
  try {
    await subscriberRepo.deleteSubscriber(req.params.id as string);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: "Failed to delete subscriber" });
  }
}