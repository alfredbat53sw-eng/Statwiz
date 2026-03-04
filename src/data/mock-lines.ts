export interface MockLine {
  lineId: string;
  book: "PRIZEPICKS" | "DRAFTKINGS" | "FANDUEL";
  sport: "NBA" | "NFL" | "NHL";
  playerName: string;
  team: string;
  opponent: string;
  marketType: string;
  statLabel: string;
  lineValue: number;
  lastFiveAverage: number;
  hitRate: number; // 0-1
  trendNote: string;
  confidence: "steady" | "hot" | "watch";
}

export const featuredLines: MockLine[] = [
  {
    lineId: "prizepicks:nba:jokic:points",
    book: "PRIZEPICKS",
    sport: "NBA",
    playerName: "Nikola Jokic",
    team: "DEN",
    opponent: "SAC",
    marketType: "POINTS",
    statLabel: "Points",
    lineValue: 27.5,
    lastFiveAverage: 31.2,
    hitRate: 0.8,
    trendNote: "Kings allow +8% points to skilled bigs over L10",
    confidence: "hot",
  },
  {
    lineId: "draftkings:nba:haliburton:pra",
    book: "DRAFTKINGS",
    sport: "NBA",
    playerName: "Tyrese Haliburton",
    team: "IND",
    opponent: "ATL",
    marketType: "PRA",
    statLabel: "Points+Rebounds+Assists",
    lineValue: 36.5,
    lastFiveAverage: 38.1,
    hitRate: 0.6,
    trendNote: "Hawks play at 102 pace (top 5), boosts assists",
    confidence: "steady",
  },
  {
    lineId: "fanduel:nba:wembanyama:blocks",
    book: "FANDUEL",
    sport: "NBA",
    playerName: "Victor Wembanyama",
    team: "SAS",
    opponent: "CHA",
    marketType: "BLOCKS",
    statLabel: "Blocks",
    lineValue: 2.5,
    lastFiveAverage: 3.1,
    hitRate: 0.7,
    trendNote: "Hornets allow the 2nd-most blocks to centers",
    confidence: "hot",
  },
];

export interface MockSlipLeg {
  playerName: string;
  statLabel: string;
  lineValue: number;
  book: string;
  ourProjection: number;
  riskFlag: "safe" | "caution" | "wild";
  note: string;
}

export const sampleSlip: MockSlipLeg[] = [
  {
    playerName: "Anthony Edwards",
    statLabel: "Points",
    lineValue: 27.5,
    book: "PrizePicks",
    ourProjection: 29.8,
    riskFlag: "safe",
    note: "Hit 4 of last 5 when Wolves face top-10 pace teams",
  },
  {
    playerName: "Domantas Sabonis",
    statLabel: "Rebounds",
    lineValue: 12.0,
    book: "FanDuel",
    ourProjection: 11.4,
    riskFlag: "caution",
    note: "Facing DEN (bottom-10 rebound pace). Maybe swap for PRA",
  },
  {
    playerName: "Jalen Brunson",
    statLabel: "Assists",
    lineValue: 7.5,
    book: "DraftKings",
    ourProjection: 8.6,
    riskFlag: "safe",
    note: "Knicks half-court sets vs WAS allow clean PnR looks",
  },
];
