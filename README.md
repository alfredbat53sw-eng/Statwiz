# Statwiz

Purple-forward sports betting intelligence for everyday bettors. Statwiz aggregates multi-book odds, highlights the most reliable props, and lets Alfred guide premium subscribers with slightly eccentric explanations.

## Why it exists

Casual bettors get dumped into noisy dashboards. Statwiz flips the script with:

- **Sport-first landing** so the user never feels lost.
- **Smart search & filters** that understand intent (player, stat, odds delta, risk appetite).
- **Slip evaluator** to paste tickets from PrizePicks, DraftKings, FanDuel, etc. and instantly see consistency scores or safer swaps.
- **Compare-books toggle** to show deltas across 18 partners without overwhelming the UX.
- **Alfred concierge** (premium) that answers stat questions in plain language with a touch of eccentricity.

## Tech stack

- [Next.js 16](https://nextjs.org/) + App Router
- TypeScript + Tailwind CSS v4
- Lucide icons
- GitHub Actions for lint/build
- Docker + Fly.io ready-to-deploy container (`Dockerfile`, `fly.toml`)

## Local development

```bash
npm install
npm run dev
```

The app runs on `http://localhost:3000`.

## Scripts

| Command          | Description                      |
| ---------------- | -------------------------------- |
| `npm run dev`    | Start local dev server           |
| `npm run lint`   | ESLint (errors fail CI)          |
| `npm run build`  | Production build (Next.js)       |
| `npm start`      | Start compiled app               |

## Deployment workflow

1. Ensure Docker is installed.
2. Build locally: `docker build -t statwiz .`
3. Run locally: `docker run -p 3000:3000 statwiz`
4. Fly.io deploy (after `fly auth login`): `fly launch --copy-config --now` or `fly deploy`.

> The included `fly.toml` uses the placeholder app name `statwiz-demo-alpha`. Update it before your first deploy.

## CI/CD

`.github/workflows/ci.yml` installs dependencies, runs `npm run lint`, and builds the app on every push/PR to `main`.

## Next milestones

- ✅ Front-end demo landing page (this repo)
- 🔄 Data provider comparison (Sportradar vs FantasyData vs The Odds API plus scraping plan)
- 🔜 PrizePicks ingestion slice → normalized Postgres tables → odds API
- ⏭️ Personal boards + Alfred in-product chat

## Project structure

```
Statwiz/
├─ src/app
│  ├─ layout.tsx    # Root layout + metadata
│  ├─ globals.css   # Tailwind base tokens & global styles
│  └─ page.tsx      # Marketing/demo surface
├─ public           # Static assets (favicons, og image)
├─ Dockerfile       # Multi-stage build for Fly.io
├─ fly.toml         # Fly app config (update app name)
└─ .github/workflows/ci.yml
```

## Questions?

Ping Alfred in Telegram or email Owen (`owen.swartley@icloud.com`). Alfred will keep pairing updates with GitHub pushes so the code powering Statwiz is always visible.
