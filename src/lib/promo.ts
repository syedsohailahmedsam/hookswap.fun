/** Promo tier helpers — full tier table in constants.ts original source */
export type PromoTierDef = { id: number; name: string; usdt: number };

export function tierById(id: number, tiers: PromoTierDef[]): PromoTierDef | undefined {
  return tiers.find((t) => t.id === id);
}
