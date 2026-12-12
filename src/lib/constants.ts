/** Shared constants — fee tiers, promo tiers, defaults. Full table in original source. */

export const DEFAULT_SLIPPAGE_BPS = 50;

export const FEE_TIER_OPTIONS = [
  { label: "0.01%", value: 100 },
  { label: "0.05%", value: 500 },
  { label: "0.3%", value: 3000 },
  { label: "1%", value: 10000 },
] as const;

export const PROMO_TIERS = [
  { id: 1, name: "Bronze", usdt: 25 },
  { id: 2, name: "Silver", usdt: 50 },
  { id: 3, name: "Gold", usdt: 100 },
] as const;
