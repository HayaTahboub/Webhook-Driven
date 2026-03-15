import axios from "axios";
import * as deliveryRepo from "../repositories/deliveryAttempt";
import { Subscriber, CreateDeliveryAttemptBody } from "../../types";

export async function deliverToSubscribers(jobId: string, subscribers: Subscriber[], result: Record<string, any>): Promise<void> {
  for (const subscriber of subscribers) {
    let delivered = false;

    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const res = await axios.post(subscriber.targetUrl, result);
        delivered = res.status >= 200 && res.status < 300;

        await deliveryRepo.createDeliveryAttempt({
          jobId,
          subscriberId: subscriber.id,
          attemptNumber: attempt,
          status: "success",
          responseCode: res.status,
        } as CreateDeliveryAttemptBody);

        if (delivered) break;
      } catch (error: any) {
        const responseCode = error.response?.status ?? null;

        await deliveryRepo.createDeliveryAttempt({
          jobId,
          subscriberId: subscriber.id,
          attemptNumber: attempt,
          status: "failed",
          responseCode,
        } as CreateDeliveryAttemptBody);

 
        await new Promise((r) => setTimeout(r, 1000 * Math.pow(2, attempt)));
      }
    }
  }
}