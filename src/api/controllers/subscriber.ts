import * as subscriberRepo from "../repositories/subscriber";
import {getPipelineById} from "../repositories/pipeline";

export async function createSubscriber(req: any, res: any) {
  try {
    const pipeline = await getPipelineById(req.body.pipelineId);
    if (!pipeline) {
      return res.status(404).json({ error: "Pipeline not found" });
    }
    
    const subscriber = await subscriberRepo.createSubscriber(req.body);
    res.status(201).json(subscriber);
  } catch (error) {
    res.status(500).json({ error: "Failed to create subscriber" });
  }
}

export async function getSubscriberById(req: any, res: any) {
  try {
    const subscriber = await subscriberRepo.getSubscriberById(req.params.id);
    if (subscriber) {
      res.json(subscriber);
    } else {
      res.status(404).json({ error: "Subscriber not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve subscriber" });
  }
}

export async function getSubscribersByPipelineId(req: any, res: any) {
  try {
    const subscribers = await subscriberRepo.getSubscribersByPipelineId(req.params.pipelineId);
    res.json(subscribers);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve subscribers" });
  }
} 


export async function getAllSubscribers(req: any, res: any) {
  try {
    const subscribers = await subscriberRepo.getAllSubscribers();
    res.json(subscribers);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve subscribers" });
  }
}

export async function updateSubscriber(req: any, res: any) {
  try {
    const updatedSubscriber = await subscriberRepo.updateSubscriber(req.params.id, req.body);
    if (updatedSubscriber) {
      res.json(updatedSubscriber);
    } else {
      res.status(404).json({ error: "Subscriber not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to update subscriber" });
  }
}

export async function deleteSubscriber(req: any, res: any) {
  try {
    await subscriberRepo.deleteSubscriber(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: "Failed to delete subscriber" });
  }
}