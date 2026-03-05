# Statwiz Infra Sandbox

Local scaffolding for the ingestion pipeline. Everything runs on your machine so there are no recurring costs until we’re ready.

## Prereqs
- Docker Desktop (or CLI)
- Node 20+

## 1. Start Redis + Postgres
```bash
docker compose up -d
```

## 2. Install deps & configure env
```bash
cd infra
cp .env.example .env
npm install
```
Adjust `.env` if you’d like to point at remote services.

## 3. Run the scheduler + worker
In two terminals:
```bash
npm run schedule   # adds repeatable jobs (PrizePicks every 60s, etc.)
npm run dev        # worker that processes jobs and logs mock output
```

## What’s inside
- `docker-compose.yml` – Redis + Postgres for zero-cost experimentation.
- `src/lib/types.ts` – shared schema for normalized lines.
- `src/connectors/prizepicks.ts` – mock connector (swap in real fetch when ready).
- `src/jobs/scheduler.ts` – BullMQ repeatable jobs per book.
- `src/jobs/worker.ts` – processes jobs and (eventually) writes to Redis/Postgres.

## Next steps
- Add connectors for DraftKings/FanDuel once we choose data sources.
- Persist results into Postgres tables (e.g., `lines`, `players`, `books`).
- Wire the Next.js site to consume the cached JSON/DB when we’re ready to go live.
