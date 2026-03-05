import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Binary,
  BookMarked,
  Bot,
  CircleDot,
  Database,
  Layers3,
  LineChart,
  Spline,
  Sparkles,
} from "lucide-react";
import { featuredLines, sampleSlip } from "@/data/mock-lines";

const heroStats = [
  { label: "Sportsbooks & DFS feeds", value: "18", hint: "PrizePicks → FanDuel" },
  { label: "Sports at launch", value: "10+", hint: "NBA, NFL, MLB, NHL, MMA, more" },
  { label: "Odds refresh", value: "60s", hint: "BullMQ + Redis queue" },
];

const featureCards = [
  {
    title: "Sport-first discovery",
    body:
      "Drop users into rich sport tiles (NBA, NFL, MLB). Each tile pre-loads pace, opponent context, and trending props before they ever touch a filter.",
    highlights: ["Instant sport context", "Favorites & trending rails", "Mobile thumb zones"],
  },
  {
    title: "Search with intent",
    body:
      "Autosuggest players, stat types, slip templates, and even user-saved boards. Filters stay optional but powerful (team, opponent, line window, risk appetite).",
    highlights: ["Query understanding", "Contextual filters", "Book-specific copy"],
  },
  {
    title: "Slip evaluator",
    body:
      "Paste any slip from PrizePicks, DraftKings, or FanDuel. We parse the legs, compare against our projections, flag risk, and suggest balance swaps in seconds.",
    highlights: ["Confidence meter", "Consistent hit-rate scoring", "Swap suggestions"],
  },
];

const sportsbooks = [
  {
    tier: "Must-have launch",
    items: ["PrizePicks", "DraftKings", "FanDuel"],
    tone: "text-lime-300",
  },
  {
    tier: "High priority",
    items: ["BetMGM", "Caesars", "Bet365", "ESPN Bet", "Fanatics", "Underdog", "Hard Rock"],
    tone: "text-sky-300",
  },
  {
    tier: "Market expanders",
    items: ["Bovada", "BetOnline", "Stake", "BetRivers", "TheScore Bet", "Betr", "Kalshi", "Polymarket"],
    tone: "text-fuchsia-300",
  },
];

const pipeline = [
  {
    title: "Ingest & orchestrate",
    icon: <Database className="size-5 text-lime-300" aria-hidden />,
    summary:
      "BullMQ-backed cron runners fetch odds per book every 30–120 seconds, normalize throttling, and retry with jitter to stay polite.",
    bullets: [
      "Book-specific cadence (PrizePicks 60s, books 120s)",
      "Structured retries + alerting", "Source health dashboards",
    ],
  },
  {
    title: "Normalize & enrich",
    icon: <Layers3 className="size-5 text-sky-300" aria-hidden />,
    summary:
      "Every line becomes a shared schema {book, sport, marketType, playerId, lineValue, odds, timestamp}.",
    bullets: [
      "Deterministic IDs (book:entryId)", "Player + team dictionaries",
      "Stat vocab (points, PRA, SOG, custom)",
    ],
  },
  {
    title: "Score & explain",
    icon: <LineChart className="size-5 text-violet-300" aria-hidden />,
    summary:
      "Rolling hit-rate, opponent context, rest days, and pace feed a simple explainable model for casual bettors.",
    bullets: [
      "7/14/30 day deltas", "Opponent pace/allowance language",
      "Volatility & consistency meters",
    ],
  },
  {
    title: "Experience layer",
    icon: <Sparkles className="size-5 text-fuchsia-300" aria-hidden />,
    summary:
      "Next.js app surfaces smart tiles, search, slip evaluator, and suggested combos with purple-forward polish.",
    bullets: ["Sport-first landing", "Pick paste evaluator", "Compare-books toggle"],
  },
  {
    title: "Personalize & chat",
    icon: <Bot className="size-5 text-amber-300" aria-hidden />,
    summary:
      "Saved boards, preferred books, and premium Alfred chat for explanations, edges, and reminders.",
    bullets: ["Bookmark props", "Daily recaps", "Chat-only insights"],
  },
];

const roadmap = [
  {
    phase: "Now",
    title: "Brand + product surface",
    detail: "Purple-forward demo site, hero sections, sportsbook tiers, and narrative scaffolding.",
    status: "Complete",
  },
  {
    phase: "Next",
    title: "Data provider bake-off",
    detail: "Compare Sportradar, FantasyData, The Odds API, SharpSports + scraping fallback. Lock cost + coverage stack.",
    status: "In progress",
  },
  {
    phase: "Soon",
    title: "API slice",
    detail: "Ship PrizePicks NBA props → normalized DB → odds API → UI. Validate latency + UX before fanning out.",
    status: "Queued",
  },
  {
    phase: "Later",
    title: "Personal boards + premium bot",
    detail: "Auth, saved slips, Alfred concierge for subscribers, mobile-friendly nav, push-ready notifications.",
    status: "Planned",
  },
];

const confidenceStyles = {
  hot: { label: "On fire", badge: "text-pink-200 bg-pink-500/20 border-pink-400/40" },
  steady: { label: "Steady", badge: "text-emerald-200 bg-emerald-500/15 border-emerald-400/30" },
  watch: { label: "Keep an eye", badge: "text-amber-200 bg-amber-500/15 border-amber-400/30" },
};

const suggestedCombos = [
  {
    title: "Steady two-leg",
    legs: ["Tyrese Haliburton PRA 36.5", "Jalen Brunson AST 7.5"],
    risk: "safe",
    rationale: "Target high-assist matchups with favorable pace + defensive gaps.",
  },
  {
    title: "Ceiling chase",
    legs: ["Victor Wembanyama BLK 2.5", "Anthony Edwards PTS 27.5", "Nikola Jokic REB 12.5"],
    risk: "spicy",
    rationale: "Ride players with matchup-friendly ceilings, but expect volatility.",
  },
  {
    title: "Underdog power play",
    legs: ["Scottie Barnes PRA 31.5", "Bam Adebayo REB 10.5"],
    risk: "balanced",
    rationale: "Two legs that correlate with slower pace and steady minutes.",
  },
];

const personalization = [
  {
    title: "Default to their book",
    detail: "Store each bettor’s primary interface (PrizePicks, DraftKings, FanDuel) so every card shows the right line first, with one-tap compare if they’re feeling spicy.",
  },
  {
    title: "Contextual nudges",
    detail: "Send subtle toasts like “Whenever Jokic plays SAC, rebounds spike 18%”. No lectures—just fast, plain-language signals that feel like a sharp friend DM’ing.",
  },
  {
    title: "Premium Alfred chat",
    detail: "Inside-app concierge (slightly eccentric by design) that answers any stat question, explains volatility, or helps build a same-game slip without leaving Statwiz.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(120,59,255,0.35),_transparent_55%),radial-gradient(circle_at_20%_20%,_rgba(14,165,233,0.25),_transparent_45%),radial-gradient(circle_at_80%_0%,_rgba(236,72,153,0.2),_transparent_50%)]" />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-16 lg:px-10">
        <header className="space-y-8 rounded-3xl border border-white/10 bg-white/5 p-10 shadow-[0_20px_80px_rgba(76,0,255,0.25)] backdrop-blur">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm text-white/80">
            <Sparkles className="size-4 text-fuchsia-300" aria-hidden />
            Statwiz • Sports Intelligence for Everyday Bettors
          </div>
          <div className="space-y-6 lg:grid lg:grid-cols-[1.2fr,0.8fr] lg:items-center lg:gap-12 lg:space-y-0">
            <div className="space-y-5">
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
                Bet smarter, not louder. Statwiz gives casual bettors a purple playground of trusted props, explanations, and Alfred-powered guidance.
              </h1>
              <p className="text-lg text-white/75">
                We aggregate 18 sportsbooks & DFS feeds, translate the math into simple language, and keep everything opinionated-but-friendly. No paywall fluff—just consistent intel you can act on.
              </p>
              <div className="flex flex-col gap-4 text-sm sm:flex-row">
                <Link
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-slate-950 transition hover:bg-slate-200"
                  href="https://statwiz-setup-deck-56cx4rugo-alfredbat53sw-3090s-projects.vercel.app/#0"
                  target="_blank"
                >
                  View product deck
                  <ArrowUpRight className="size-4" aria-hidden />
                </Link>
                <a
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 font-medium text-white/80 transition hover:border-white/60 hover:text-white"
                  href="mailto:owen.swartley@icloud.com"
                >
                  Let’s talk data partners
                  <ArrowRight className="size-4" aria-hidden />
                </a>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/15 bg-white/5 px-4 py-6 text-center"
                >
                  <div className="text-3xl font-semibold text-white">{stat.value}</div>
                  <p className="mt-1 text-sm text-white/70">{stat.label}</p>
                  <p className="mt-2 text-xs text-white/50">{stat.hint}</p>
                </div>
              ))}
            </div>
          </div>
        </header>

        <section className="grid gap-6 md:grid-cols-3">
          {featureCards.map((card) => (
            <div
              key={card.title}
              className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 via-white/5 to-white/0 p-6"
            >
              <h3 className="text-xl font-semibold text-white">{card.title}</h3>
              <p className="mt-3 text-sm text-white/70">{card.body}</p>
              <ul className="mt-5 space-y-2 text-sm text-white/80">
                {card.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CircleDot className="size-3 text-fuchsia-300" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-wide text-white/60">Sample signals</p>
              <h2 className="text-2xl font-semibold text-white">Live board preview (mock data)</h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-white/70">
              <LineChart className="size-4 text-lime-200" aria-hidden />
              Powered by local mock odds until feeds go live.
            </div>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {featuredLines.map((line) => {
              const style = confidenceStyles[line.confidence];
              return (
                <div key={line.lineId} className="rounded-2xl border border-white/10 bg-slate-950/50 p-5">
                  <div className="flex items-center justify-between text-xs text-white/60">
                    <span>{line.book}</span>
                    <span>{line.sport}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-semibold text-white">{line.playerName}</h3>
                  <p className="text-sm text-white/60">{line.team} vs {line.opponent}</p>
                  <div className="mt-4 flex items-center justify-between rounded-2xl bg-white/5 p-3">
                    <div>
                      <p className="text-xs uppercase tracking-wide text-white/50">{line.statLabel}</p>
                      <p className="text-2xl font-semibold text-white">{line.lineValue}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-white/50">L5 avg</p>
                      <p className="text-xl font-semibold text-white">{line.lastFiveAverage.toFixed(1)}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-white/70">{line.trendNote}</p>
                  <div className="mt-4 flex items-center justify-between text-sm text-white/70">
                    <span>Hit {Math.round(line.hitRate * 100)}% L5</span>
                    <span className={`rounded-full border px-3 py-1 text-[11px] ${style.badge}`}>{style.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-wide text-white/60">
                Launch cohorts
              </p>
              <h2 className="text-2xl font-semibold text-white">Books & DFS partners</h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-white/70">
              <BookMarked className="size-4 text-sky-200" aria-hidden />
              Sequence by tier, phase rollout safely.
            </div>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {sportsbooks.map((group) => (
              <div key={group.tier} className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
                <p className={`text-sm font-medium ${group.tone}`}>{group.tier}</p>
                <ul className="mt-4 space-y-3 text-white/85">
                  {group.items.map((book) => (
                    <li key={book} className="flex items-center gap-2 text-sm">
                      <Binary className="size-4 text-white/40" aria-hidden />
                      {book}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <div className="flex items-center gap-2 text-sm text-white/60">
              <LineChart className="size-4" aria-hidden />
              Pipeline, end to end
            </div>
            <h2 className="mt-3 text-2xl font-semibold text-white">
              Data ops blueprint (so bettors trust every pixel)
            </h2>
            <div className="mt-8 space-y-6">
              {pipeline.map((step) => (
                <div key={step.title} className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
                  <div className="flex items-center gap-3 text-white">
                    <div className="rounded-full bg-white/5 p-2">{step.icon}</div>
                    <div>
                      <p className="text-lg font-medium">{step.title}</p>
                      <p className="text-sm text-white/70">{step.summary}</p>
                    </div>
                  </div>
                  <ul className="mt-4 grid gap-2 text-sm text-white/75 sm:grid-cols-2">
                    {step.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <ArrowRight className="mt-1 size-3 text-fuchsia-300" aria-hidden />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <div className="flex items-center gap-2 text-sm text-white/60">
                <Layers3 className="size-4" aria-hidden />
                Product roadmap
              </div>
              <h2 className="mt-3 text-2xl font-semibold text-white">
                Build deliberately, thrill users relentlessly
              </h2>
              <div className="mt-6 space-y-5">
                {roadmap.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                    <p className="text-xs uppercase tracking-wide text-white/50">{item.phase}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <h3 className="text-lg font-medium text-white">{item.title}</h3>
                      <span className="rounded-full border border-white/20 px-3 py-0.5 text-xs text-white/70">
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-white/75">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <div className="flex items-center gap-2 text-sm text-white/60">
                <Bot className="size-4" aria-hidden />
                Personalization & premium chat
              </div>
              <h2 className="mt-3 text-2xl font-semibold text-white">Tailored flows + slightly eccentric Alfred responses</h2>
              <div className="mt-6 space-y-4">
                {personalization.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-white/10 bg-slate-900/50 p-4">
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="mt-1 text-sm text-white/70">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-wide text-white/60">Filters & pick builder helpers</p>
              <h2 className="text-2xl font-semibold text-white">Accessible statistics that still feel advanced</h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-white/70">
              <Spline className="size-4 text-violet-200" aria-hidden />
              Search understands intent (not just keywords).
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              "Player / team / opponent",
              "Stat focus (PTS, PRA, SOG, custom)",
              "Line delta vs book",
              "Risk appetite toggles",
              "Hit-rate thresholds",
              "Book compare toggle",
            ].map((filter) => (
              <div key={filter} className="rounded-2xl border border-white/10 bg-slate-900/40 p-4 text-sm text-white/80">
                {filter}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-wide text-white/60">Suggested combos</p>
              <h2 className="text-2xl font-semibold text-white">Ready-made slips for quick inspiration</h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-white/70">
              <Sparkles className="size-4 text-pink-200" aria-hidden />
              Generated from the same pipeline that feeds the UI.
            </div>
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {suggestedCombos.map((combo) => (
              <div key={combo.title} className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
                <div className="flex items-center justify-between text-xs text-white/60">
                  <span>{combo.title}</span>
                  <span className="capitalize">{combo.risk}</span>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-white">
                  {combo.legs.map((leg) => (
                    <li key={leg} className="flex items-center gap-2">
                      <CircleDot className="size-3 text-fuchsia-300" aria-hidden />
                      {leg}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-white/70">{combo.rationale}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-wide text-white/60">Slip evaluator</p>
              <h2 className="text-2xl font-semibold text-white">Paste, parse, flag, suggest</h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-white/70">
              <Bot className="size-4 text-violet-200" aria-hidden />
              Alfred narrates why each leg is safe or spicy.
            </div>
          </div>
          <div className="mt-6 grid gap-4">
            {sampleSlip.map((leg, idx) => (
              <div key={leg.playerName} className="rounded-2xl border border-white/10 bg-slate-900/50 p-5">
                <div className="flex items-center justify-between text-xs text-white/60">
                  <span>Leg {idx + 1}</span>
                  <span>{leg.book}</span>
                </div>
                <div className="mt-2 flex flex-wrap items-baseline gap-3 text-white">
                  <h3 className="text-xl font-semibold">{leg.playerName}</h3>
                  <span className="text-sm text-white/70">{leg.statLabel}</span>
                </div>
                <div className="mt-3 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl bg-white/5 p-3 text-center">
                    <p className="text-xs text-white/50">Book line</p>
                    <p className="text-2xl font-semibold">{leg.lineValue}</p>
                  </div>
                  <div className="rounded-xl bg-white/5 p-3 text-center">
                    <p className="text-xs text-white/50">Statwiz projection</p>
                    <p className="text-2xl font-semibold">{leg.ourProjection.toFixed(1)}</p>
                  </div>
                  <div className="rounded-xl bg-white/5 p-3 text-center">
                    <p className="text-xs text-white/50">Flag</p>
                    <p className="text-lg font-semibold capitalize">{leg.riskFlag}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-white/75">{leg.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-gradient-to-r from-fuchsia-600/40 via-purple-600/40 to-blue-600/40 p-8 text-white">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-wide text-white/70">Ready for the next unlock</p>
              <h2 className="text-3xl font-semibold">Next up: wireframes + data provider decisions</h2>
              <p className="text-white/80">
                I’ll keep pushing autonomously—Sportradar vs FantasyData quotes, BullMQ scaffolding, Redis/Postgres provisioning, and the initial PrizePicks slice. You’ll get tidy updates only when decisions are needed.
              </p>
            </div>
            <div className="space-y-4">
              <a
                className="flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-slate-900 shadow-lg transition hover:bg-slate-100"
                href="https://github.com/alfredbat53sw-eng/Statwiz"
                target="_blank"
              >
                View repo progress
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
              <p className="text-center text-sm text-white/80">
                Alfred handles GitHub, Docker, Fly, and Telegram. Owen stays focused on vision.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
