# Provider Comparison (March 2026)

| Vendor | Coverage | Pricing (starter) | Pros | Cons / Questions | Status |
| --- | --- | --- | --- | --- | --- |
| **Sportradar** | Global (NBA/NFL/MLB/NHL, niche leagues) | $$$ – enterprise quotes (~$2–3k/mo per sport) | Official feeds, historical depth, fast updates, addons (injuries, tracking) | Expensive, contract-heavy, minimum spend | Gathering quote |
| **FantasyData** | US major sports + niche | $$ – ~$750/mo per sport for real-time | REST API, clean docs, good support, flexible plans | Hit-rate metadata limited, no sportsbook odds | High interest
| **The Odds API** | 30+ books, global | $ – per-request credit packs (~$40 for 5k calls) | Simple odds aggregation, lots of books, no contracts | Limited historical depth, request throttles | Ideal for early sportsbook coverage
| **SharpSports** | PrizePicks, Underdog, books | $$ – pay-as-you-go lines (~$199/mo starter) | Tailored to prop bet tooling, includes projections | Younger product, need to vet SLA | Pending meeting
| **Scraping fallback** | Whatever we target | Hosting + maintenance only | Zero vendor cost, flexible | Needs headless browsers, risk of blocks, brittle | Use only for gaps (Kalshi, Polymarket)

## Recommendation (demo phase)
1. Use **The Odds API** + **SharpSports** for fast sportsbook/DFS coverage once we need live data.
2. Layer **FantasyData** for richer stat context when we begin automated explanations.
3. Keep scraping scripts in reserve for niche markets (Kalshi, Polymarket) until formal APIs exist.

## Actions
- [ ] Collect final quotes (Sportradar, SharpSports).
- [ ] Build POC connector using The Odds API credit pack.
- [ ] Decide which vendors warrant contracts post-demo.
