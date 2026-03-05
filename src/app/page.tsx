import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CircleDot,
  Globe,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { buildMockFeed } from "@/data/mock-live";

export const dynamic = "force-dynamic";

const heroStats = [
  { label: "Books & DFS feeds", value: "18", hint: "PrizePicks → BetMGM" },
  { label: "Sports supported", value: "10+", hint: "NBA • NFL • MLB • NHL" },
  { label: "Update cadence", value: "60s", hint: "BullMQ queues" },
];

const sportTiles = [
  {
    sport: "NBA props",
    blurb: "Pace-adjusted projections, matchup language, and pick-ready cards.",
  },
  {
    sport: "NFL props",
    blurb: "Drive context, weather flags, and correlation-friendly legs.",
  },
  {
    sport: "MLB market",
    blurb: "Pitcher vs batter splits, bullpen fatigue, and run lines.",
  },
  {
    sport: "NHL edges",
    blurb: "Shot volume, goalie form, and pace-normalized lines.",
  },
  {
    sport: "Alt markets",
    blurb: "Polymarket, Kalshi, and emerging DFS plays built into the flow.",
  },
];

const testimonials = [
  {
    name: "Noah (Pilot bettor)",
    quote:
      "Statwiz summarizes an entire research session in one scroll. I can build slips while waiting in line at the arena.",
  },
  {
    name: "Priya (Product lead)",
    quote:
      "The mix of transparency + concierge tone feels like the first power tool for casual bettors, not sharks.",
  },
  {
    name: "Julian (Sportsbook partner)",
    quote:
      "They respect compliance while making bettors smarter. That’s rare and valuable.",
  },
];

const faqs = [
  {
    q: "Is this running on live odds?",
    a: "This demo uses simulated feeds. Real providers (Odds API, SharpSports, etc.) snap in once we flip the switch.",
  },
  {
    q: "How fast will updates be?",
    a: "BullMQ queues refresh DFS books every 60 seconds and traditional books every 90 seconds, all cached locally.",
  },
  {
    q: "What about compliance and safety?",
    a: "We bake responsible messaging, audit logs, and per-market guardrails into the product and infra.",
  },
];

export default async function Home() {
  const feed = buildMockFeed();
  const lastUpdated = new Date(feed.asOf).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(120,59,255,0.35),_transparent_55%),radial-gradient(circle_at_20%_20%,_rgba(14,165,233,0.25),_transparent_45%),radial-gradient(circle_at_80%_0%,_rgba(236,72,153,0.2),_transparent_50%)]" />
      <div className="mx-auto w-full max-w-6xl px-6 py-10 lg:px-10">
        <header className="flex flex-col gap-8">
          <nav className="flex flex-col items-center justify-between gap-4 rounded-full border border-white/10 bg-white/5 px-6 py-3 backdrop-blur md:flex-row">
            <div className="flex items-center gap-2 text-lg font-semibold">
              <Sparkles className="size-5 text-violet-300" aria-hidden />
              Statwiz
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm text-white/70">
              <span>Product</span>
              <span>Pipeline</span>
              <span>Safety</span>
              <span>Contact</span>
            </div>
            <div className="flex gap-3">
              <Link
                className="rounded-full border border-white/30 px-5 py-2 text-sm text-white/80 transition hover:border-white"
                href="mailto:owen.swartley@icloud.com"
              >
                Email Owen
              </Link>
              <Link
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
                href="https://statwiz-setup-deck-56cx4rugo-alfredbat53sw-3090s-projects.vercel.app/#0"
                target="_blank"
              >
                View deck
                <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </div>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
            <div className="space-y-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm text-white/70">
                <ShieldCheck className="size-4 text-emerald-200" aria-hidden />
                Demo playground · compliant · zero spend
              </p>
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
                A purple command center for bettors who want clarity, speed, and Alfred-level guidance.
              </h1>
              <p className="text-lg text-white/75">
                Live odds adapters snap in when we flip the switch. For now, Statwiz simulates the full experience—featured props, suggested combos, slip evaluator, and responsible messaging.
              </p>
              <div className="flex flex-col gap-4 text-sm sm:flex-row">
                <Link
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-slate-900 transition hover:bg-slate-200"
                  href="https://github.com/alfredbat53sw-eng/Statwiz"
                  target="_blank"
                >
                  Browse the repo
                  <ArrowUpRight className="size-4" aria-hidden />
                </Link>
                <a
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 font-medium text-white/80 transition hover:border-white"
                  href="mailto:owen.swartley@icloud.com"
                >
                  Request a walkthrough
                  <ArrowRight className="size-4" aria-hidden />
                </a>
              </div>
            </div>

            <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm uppercase tracking-wide text-white/60">What’s ready</p>
              <ul className="space-y-3 text-white/80">
                <li className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="size-4 text-emerald-300" aria-hidden />
                  Demo-safe marketing surface with live-feeling data.
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="size-4 text-emerald-300" aria-hidden />
                  BullMQ ingestion scaffolding (Redis + Postgres) ready to plug real feeds.
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="size-4 text-emerald-300" aria-hidden />
                  Provider comparison + zero-cost roadmap for the next phase.
                </li>
              </ul>
            </div>
          </div>
        </header>

        <section className="mt-16 grid gap-4 sm:grid-cols-3">
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-6 text-center"
            >
              <div className="text-3xl font-semibold text-white">{stat.value}</div>
              <p className="mt-1 text-sm text-white/70">{stat.label}</p>
              <p className="mt-2 text-xs text-white/50">{stat.hint}</p>
            </div>
          ))}
        </section>

        <section className="mt-16 rounded-3xl border border-white/10 bg-white/5 p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-wide text-white/60">Coverage</p>
              <h2 className="text-2xl font-semibold">Every major sport, clearly packaged</h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-white/70">
              <Globe className="size-4 text-sky-200" aria-hidden />
              Global-ready architecture
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {sportTiles.map((tile) => (
              <div key={tile.sport} className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
                <h3 className="text-lg font-semibold">{tile.sport}</h3>
                <p className="mt-2 text-sm text-white/70">{tile.blurb}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-3xl border border-white/10 bg-white/5 p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-wide text-white/60">Live board preview</p>
              <h2 className="text-2xl font-semibold">Featured props (simulated)</h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-white/70">
              <CircleDot className="size-4 text-pink-200" aria-hidden />
              Updated {lastUpdated}
            </div>
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {feed.featured.map((line) => (
              <div key={line.lineId} className="rounded-2xl border border-white/10 bg-slate-900/50 p-5">
                <div className="flex items-center justify-between text-xs text-white/60">
                  <span>{line.book}</span>
                  <span>{line.sport}</span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white/60">{line.playerName}</p>
                    <p className="text-2xl font-semibold text-white">{line.statLabel}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-white/50">Line</p>
                    <p className="text-xl font-semibold">{line.lineValue}</p>
                  </div>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl bg-white/5 p-3 text-center">
                    <p className="text-xs text-white/50">Projection</p>
                    <p className="text-lg font-semibold">{line.projection.toFixed(1)}</p>
                  </div>
                  <div className="rounded-xl bg-white/5 p-3 text-center">
                    <p className="text-xs text-white/50">Hit rate</p>
                    <p className="text-lg font-semibold">{Math.round(line.hitRate * 100)}%</p>
                  </div>
                  <div className="rounded-xl bg-white/5 p-3 text-center">
                    <p className="text-xs text-white/50">Confidence</p>
                    <p className="text-lg font-semibold capitalize">{line.confidence}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <div className="flex items-center gap-2 text-sm text-white/60">
              <Sparkles className="size-4" aria-hidden />
              Suggested combos
            </div>
            <h2 className="mt-2 text-2xl font-semibold">Ready-made slips for inspiration</h2>
            <div className="mt-6 space-y-4">
              {feed.combos.map((combo) => (
                <div key={combo.title} className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
                  <div className="flex items-center justify-between text-xs text-white/60">
                    <span>{combo.title}</span>
                    <span>{combo.risk}</span>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-white/80">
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
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <div className="flex items-center gap-2 text-sm text-white/60">
              <ShieldCheck className="size-4" aria-hidden />
              Slip evaluator
            </div>
            <h2 className="mt-2 text-2xl font-semibold">Paste, parse, flag, suggest</h2>
            <div className="mt-6 space-y-4">
              {feed.slip.map((leg) => (
                <div key={leg.playerName} className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
                  <div className="flex items-center justify-between text-xs text-white/60">
                    <span>{leg.playerName}</span>
                    <span className="capitalize">{leg.riskFlag}</span>
                  </div>
                  <div className="mt-2 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-xl bg-white/5 p-3 text-center">
                      <p className="text-xs text-white/50">Book line</p>
                      <p className="text-lg font-semibold">{leg.lineValue}</p>
                    </div>
                    <div className="rounded-xl bg-white/5 p-3 text-center">
                      <p className="text-xs text-white/50">Projection</p>
                      <p className="text-lg font-semibold">{leg.projection.toFixed(1)}</p>
                    </div>
                    <div className="rounded-xl bg-white/5 p-3 text-center">
                      <p className="text-xs text-white/50">Insight</p>
                      <p className="text-sm text-white/70">{leg.note}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16 rounded-3xl border border-white/10 bg-white/5 p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-wide text-white/60">Safety + trust</p>
              <h2 className="text-2xl font-semibold">We treat compliance as a feature</h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-white/70">
              <ShieldCheck className="size-4 text-emerald-200" aria-hidden />
              Responsible play baked in
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
              <p className="text-lg font-semibold">Audit-ready</p>
              <p className="mt-2 text-sm text-white/70">
                Every data call, cron job, and slip suggestion is logged for review. Easy to hand regulators a paper trail.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
              <p className="text-lg font-semibold">Responsible messaging</p>
              <p className="mt-2 text-sm text-white/70">
                Reminders, loss-limit education, and market-specific disclaimers show up natively.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
              <p className="text-lg font-semibold">Secure playground</p>
              <p className="mt-2 text-sm text-white/70">
                Demo stays local/offline until we bring real providers online, so we can iterate freely.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-16 rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold">What early users say</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.name} className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
                <Star className="size-5 text-amber-300" aria-hidden />
                <p className="mt-4 text-sm text-white/80">“{item.quote}”</p>
                <p className="mt-4 text-xs uppercase tracking-wide text-white/60">{item.name}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold">FAQ</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {faqs.map((item) => (
              <div key={item.q} className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
                <p className="text-sm font-semibold text-white">{item.q}</p>
                <p className="mt-2 text-sm text-white/70">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-16 rounded-3xl border border-white/10 bg-gradient-to-r from-fuchsia-600/40 via-purple-600/40 to-blue-600/40 p-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <p className="text-sm uppercase tracking-wide text-white/70">Next steps</p>
              <h2 className="text-3xl font-semibold">Ready to turn on live feeds?</h2>
              <p className="mt-3 text-white/80">
                Choose a provider (Odds API, SharpSports, etc.), drop the API key into our infra sandbox, and Alfred will route it into the UI in minutes.
              </p>
              <div className="mt-6 flex flex-col gap-3 text-sm sm:flex-row">
                <a
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-slate-900 transition hover:bg-slate-100"
                  href="mailto:owen.swartley@icloud.com"
                >
                  Schedule a handoff
                  <ArrowRight className="size-4" aria-hidden />
                </a>
                <Link
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 font-semibold text-white/80 transition hover:border-white"
                  href="https://github.com/alfredbat53sw-eng/Statwiz"
                  target="_blank"
                >
                  View docs
                  <ArrowUpRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>
            <div className="space-y-4 text-sm text-white/80">
              <p>
                Statwiz is a demo experience. Odds shown are simulated and for product illustration only. Real betting interfaces require licensed data feeds and responsible-gaming measures.
              </p>
              <p>
                Contact: <a className="underline" href="mailto:owen.swartley@icloud.com">owen.swartley@icloud.com</a>
              </p>
              <p>© {new Date().getFullYear()} Statwiz • “Purple playground” experiments powered by Alfred.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
