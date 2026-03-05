import "dotenv/config";

export const env = {
  redisUrl: process.env.REDIS_URL ?? "redis://localhost:6379",
  prizePicksApiBase:
    process.env.PRIZEPICKS_API_BASE ?? "https://api.prizepicks.com/projections",
};
