import { oddsQueue, oddsScheduler } from "../lib/queue.js";

const intervalsMs: Record<string, number> = {
  PRIZEPICKS: 60_000,
  DRAFTKINGS: 90_000,
  FANDUEL: 90_000,
};

async function main() {
  await oddsScheduler.waitUntilReady();

  for (const [book, every] of Object.entries(intervalsMs)) {
    await oddsQueue.add(
      "fetch-book",
      { book },
      { repeat: { every }, removeOnComplete: true }
    );
  }

  console.log("Scheduled odds jobs:", Object.keys(intervalsMs));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
