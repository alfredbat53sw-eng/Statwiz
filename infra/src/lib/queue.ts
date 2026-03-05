import { Queue, Worker, QueueScheduler } from "bullmq";
import { env } from "./env.js";

const connection = {
  connection: {
    url: env.redisUrl,
  },
};

export const oddsQueue = new Queue("odds", connection);
export const oddsScheduler = new QueueScheduler("odds", connection);

export const createWorker = (handler: Parameters<typeof Worker>[1]) =>
  new Worker("odds", handler, connection);
