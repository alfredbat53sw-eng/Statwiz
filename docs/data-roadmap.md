# Statwiz Data & Pipeline Roadmap

> Demo-first, near-zero cost. Everything below runs locally (Docker/Node) until we approve paid feeds.

## 1. Provider shortlist

| Tier | Vendors | Notes |
| --- | --- | --- |
| Launch slice | PrizePicks API (JSON), DraftKings SB, FanDuel SB | Free/public endpoints (or scraped) good enough for demos. Build adapters with throttling + UA rotation. |
| Paid contenders | Sportradar, FantasyData, The Odds API, SharpSports | Request eval credentials only when we need real accuracy. Track pricing vs coverage in a shared sheet. |
| Alt markets | Betr, Kalshi, Polymarket, Stake | Keep connectors modular so we can bolt these on once core experience feels great. |

## 2. Scheduler & orchestration

- **BullMQ + Redis (Docker compose)** for local cron tests. Example job definition:
  ```ts
  oddsQueue.add(
    book,
    { book, sport },
    { repeat: { every: intervalMs[book] }, removeOnComplete: true }
  );
  ```
- Interval map: PrizePicks 60s, DraftKings/FanDuel 90s, long-tail 120–180s.
- Every job writes to local JSON files (demo) or Redis cache (future) so we can hydrate the UI without paid infra.

## 3. Normalized schema

```ts
export interface NormalizedLine {
  lineId: string;         // book:externalId
  book: string;           // PRIZEPICKS | DRAFTKINGS | ...
  sport: string;          // NBA | NFL | ...
  playerId: string;       // slugged "nba:nuggets:jokic"
  playerName: string;
  team?: string;
  opponent?: string;
  marketType: string;     // POINTS | PRA | SOG | CUSTOM
  statLabel: string;      // "Points", "Rebounds", etc.
  lineValue: number;
  oddsAmerican?: number;
  oddsDecimal?: number;
  lastUpdated: string;    // ISO timestamp
  metadata: Record<string, unknown>;
}
```

- Store as rows in Postgres/Timescale when we move beyond demo. For now we’ll keep them in `mock-lines.ts` so the UI can show “live” cards.

## 4. Storage & API (demo mode)

- **Now:** static mock objects → Next.js components.
- **Next:** local Postgres via Docker compose (`postgres:16-alpine`) + Prisma schema for normalized lines, books, players, and user prefs.
- **API plan:** `/api/lines`, `/api/players/:id`, `/api/slips/evaluate`, `/api/books` served from Next.js route handlers (no extra server cost until we outgrow it).

## 5. Personalization & chatbot

- Persist saved props + preferred books in Postgres.
- Alfred chat runs via existing OpenClaw gateway; premium users get an in-app drawer hitting a dedicated agent session.
- Tone: “slightly eccentric hype analyst” per your request.

## 6. Cost guardrails

- Keep everything inside Docker/Node locally until we need live demos.
- When ready for hosting, start on **Fly.io free tier** (shared-cpu-1x, one region) or **Vercel hobby** for purely static builds.
- Only subscribe to paid data after we finish the PrizePicks slice and prove value.

## 7. Next deliverables

1. ✅ Marketing site + storytelling (done).
2. 🔄 Mock data powering “suggested props” + slip evaluator visuals (in progress).
3. 🔄 Ingestion scaffolding repo folder (`infra/`) with BullMQ skeleton + schema typings.
4. 🔜 Provider comparison memo once quotes/coverage tables come back.
