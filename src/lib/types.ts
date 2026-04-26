export type PricingVerdict = "fair" | "overpriced" | "fraud";

export interface LineItem {
  id: string;
  name: string;
  billedPrice: number;
  fairPrice: number;
  verdict: PricingVerdict;
  verdictLabel: string;
  note?: string;
}

export interface AnalysisResult {
  totalBilled: number;
  fairMarketValue: number;
  overchargeAmount: number;
  items: LineItem[];
  disputeScript: string;
  analyzedAt: string;
}

export type AppState = "upload" | "processing" | "results" | "dispute";
