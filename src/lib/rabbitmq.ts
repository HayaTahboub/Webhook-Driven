import amqplib from "amqplib";
import { JobMessage } from "../types";

const QUEUE = "jobs";
let channel: amqplib.Channel | null = null;

async function getChannel(): Promise<amqplib.Channel> {
    if (!channel) {
        let retries = 10;
        while (retries > 0) {
            try {
                const connection = await amqplib.connect(process.env.RABBITMQ_URL!);
                channel = await connection.createChannel();
                await channel.assertQueue(QUEUE, { durable: true });
                channel.prefetch(1);
                console.log("Connected to RabbitMQ");
                break;
            } catch (error) {
                retries--;
                console.log(`RabbitMQ not ready, retrying... (${retries} attempts left)`);
                await new Promise(r => setTimeout(r, 3000)); 
            }
        }
        if (!channel) throw new Error("Failed to connect to RabbitMQ after multiple retries");
    }
    return channel as amqplib.Channel;
}

export async function consumeJob(callback: (jobMessage: JobMessage) => Promise<void>): Promise<void> {
  try {
    const channel = await getChannel();
    console.log(`Waiting for messages in ${QUEUE}...`);

    channel.consume(QUEUE, async (msg: any ) => {
      if(!msg) return;
      const jobMessage = JSON.parse(msg.content.toString());

      try{
        await callback(jobMessage); 
        channel.ack(msg);
      }catch(error){
        console.error("Error processing message:", error);
        channel.nack(msg, false, false); 
      }
    });
  } catch (error) {
    console.error("Error consuming messages:", error);
  }
}


export async function publishJob(jobMessage: JobMessage): Promise<void> {
  try {
    const channel = await getChannel();
    channel.sendToQueue(QUEUE, Buffer.from(JSON.stringify(jobMessage)), { persistent: true });
    console.log(`Published job message to ${QUEUE}`);

  } catch (error) {
    console.error("Error publishing message:", error);
  }
}   