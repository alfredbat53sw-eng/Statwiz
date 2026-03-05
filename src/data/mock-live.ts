export interface LiveLine {
  lineId: string;
  book: string;
  sport: string;
  playerName: string;
  team: string;
  opponent: string;
  statLabel: string;
  lineValue: number;
  projection: number;
  hitRate: number;
  confidence: "hot" | "steady" | "watch";
}

export interface LiveCombo {
  title: string;
  legs: string[];
  risk: string;
  rationale: string;
}

export interface LiveSlipLeg {
  playerName: string;
  statLabel: string;
  lineValue: number;
  projection: number;
  riskFlag: string;
  note: string;
}

export interface LiveFeed {
  asOf: string;
  featured: LiveLine[];
  combos: LiveCombo[];
  slip: LiveSlipLeg[];
}

const baseLines: Omit<LiveLine, "lineId" | "projection" | "hitRate">[] = [
  {
    book: "PrizePicks",
    sport: "NBA",
    playerName: "Nikola Jokic",
    team: "DEN",
    opponent: "@ SAC",
    statLabel: "Points",
    lineValue: 28.5,
    confidence: "hot",
  },
  {
    book: "DraftKings",
    sport: "NBA",
    playerName: "Tyrese Haliburton",
    team: "IND",
    opponent: "vs BOS",
    statLabel: "PRA",
    lineValue: 37.5,
    confidence: "steady",
  },
  {
    book: "FanDuel",
    sport: "NBA",
    playerName: "Victor Wembanyama",
    team: "SAS",
    opponent: "@ CHA",
    statLabel: "Blocks",
    lineValue: 2.5,
    confidence: "hot",
  },
  {
    book: "BetMGM",
    sport: "NBA",
    playerName: "Anthony Edwards",
    team: "MIN",
    opponent: "vs LAL",
    statLabel: "Points",
    lineValue: 27.5,
    confidence: "watch",
  },
];

function jitter(base: number, spread = 1.5) {
  return Number((base + (Math.random() - 0.5) * spread).toFixed(1));
}

export function buildMockFeed(): LiveFeed {
  const featured = baseLines.map((line) => ({
    lineId: `${line.playerName}:${line.statLabel}`,
    ...line,
    projection: jitter(line.lineValue + 1.5, 2),
    hitRate: Math.min(0.95, Math.max(0.45, Math.random() * 0.4 + 0.5)),
  }));

  const combos: LiveCombo[] = [
    {
      title: "Steady two-leg",
      legs: ["Tyrese Haliburton PRA 37.5", "Jalen Brunson AST 7.5"],
      risk: "Safe",
      rationale: "Target high-assist matchups with top-5 pace teams.",
    },
    {
      title: "Ceiling chase",
      legs: ["Victor Wembanyama BLK 2.5", "Anthony Edwards PTS 27.5", "Nikola Jokic REB 12.5"],
      risk: "Spicy",
      rationale: "Ride matchup-friendly ceilings. Expect volatility but massive upside.",
    },
    {
      title: "Underdog power play",
      legs: ["Scottie Barnes PRA 32.5", "Bam Adebayo REB 10.5"],
      risk: "Balanced",
      rationale: "Two legs that correlate with slower pace and steady minutes.",
    },
  ];

  const slip: LiveSlipLeg[] = featured.slice(0, 3).map((line) => ({
    playerName: line.playerName,
    statLabel: line.statLabel,
    lineValue: line.lineValue,
    projection: line.projection,
    riskFlag: line.confidence === "hot" ? "safe" : line.confidence === "steady" ? "balanced" : "caution",
    note:
      line.confidence === "hot"
        ? "Matchup boosts pace + usage."
        : line.confidence === "steady"
        ? "Projection slightly above market line."
        : "Opponent limits possessions—monitor news.",
  }));

  return {
    asOf: new Date().toISOString(),
    featured,
    combos,
    slip,
  };
}
