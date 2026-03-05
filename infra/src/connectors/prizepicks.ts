import dayjs from "dayjs";
import { NormalizedLine } from "../lib/types.js";
import { env } from "../lib/env.js";

export async function fetchPrizePicksLines(): Promise<NormalizedLine[]> {
  // TODO: call the actual API once we’re ready. For now, mock data keeps the flow free.
  const mock = [
    {
      lineId: `prizepicks:nba:jokic:points`,
      book: "PRIZEPICKS",
      sport: "NBA",
      playerName: "Nikola Jokic",
      team: "DEN",
      opponent: "SAC",
      marketType: "POINTS" as const,
      statLabel: "Points",
      lineValue: 27.5,
      oddsAmerican: 100,
      lastUpdated: dayjs().toISOString(),
    },
  ];

  if (process.env.NODE_ENV === "development") {
    return mock;
  }

  const response = await fetch(env.prizePicksApiBase);
  if (!response.ok) {
    throw new Error(`PrizePicks fetch failed: ${response.status}`);
  }
  await response.json();
  // TODO: map API payloads into NormalizedLine
  return mock;
}
