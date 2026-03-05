export type MarketType =
  | "POINTS"
  | "REBOUNDS"
  | "ASSISTS"
  | "PRA"
  | "BLOCKS"
  | "CUSTOM";

export interface NormalizedLine {
  lineId: string;
  book: string;
  sport: string;
  playerName: string;
  team?: string;
  opponent?: string;
  marketType: MarketType;
  statLabel: string;
  lineValue: number;
  oddsAmerican?: number;
  oddsDecimal?: number;
  lastUpdated: string;
  metadata?: Record<string, unknown>;
}
