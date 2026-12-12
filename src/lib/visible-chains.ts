import type { SiteOptions } from "@/lib/site-options";

/** Filter supported chains by /options toggles */
export function filterChainsByOptions<T extends { id: number }>(
  chains: readonly T[],
  isOn: (key: keyof SiteOptions) => boolean,
  chainOptionMap: Record<number, keyof SiteOptions>
): T[] {
  return chains.filter((c) => {
    const flag = chainOptionMap[c.id];
    if (!flag) return true;
    return isOn(flag);
  });
}
