import { createWorker } from "../lib/queue.js";
import { fetchPrizePicksLines } from "../connectors/prizepicks.js";

const worker = createWorker(async (job) => {
  const { book } = job.data as { book: string };

  switch (book) {
    case "PRIZEPICKS": {
      const lines = await fetchPrizePicksLines();
      console.log(`Fetched ${lines.length} lines for ${book}`);
      // TODO: persist to Postgres/Redis once we’re ready.
      return lines;
    }
    default:
      console.warn(`No connector implemented for ${book}`);
      return [];
  }
});

worker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  console.error(`Job ${job?.id} failed`, err);
});
