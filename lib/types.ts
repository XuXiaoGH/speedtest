import { z } from "zod";

export const DigestItemSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
  category: z.string().optional(),
  source: z.string().url().optional(),
  importance: z.number().int().min(1).max(5).optional()
});

export const DigestItemsSchema = z.array(DigestItemSchema).max(10);

export type DigestItem = z.infer<typeof DigestItemSchema>;

export type DailyDigestRow = {
  run_date: string; // YYYY-MM-DD
  issue_number: number;
  items: DigestItem[];
  created_at: string;
  updated_at: string;
};

export type FundingExchange = "okx" | "bybit" | "bitget" | "gate";

export type FundingRateItem = {
  exchange: FundingExchange;
  symbol: string; // normalized, e.g. BTC/USDT
  rawSymbol: string;
  rate: number; // decimal, e.g. 0.0001
  nextFundingTime?: number; // ms timestamp
  volume24h?: number;
  price?: number;
  openInterest?: number;
};

export type FundingSymbolGroup = {
  symbol: string;
  items: FundingRateItem[];
  spread: number; // max - min
};




