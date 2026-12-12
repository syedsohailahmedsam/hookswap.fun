/**
 * Site feature flags stored in Supabase site_options + /options UI.
 * Full option keys and defaults (~24k) in original source.
 */
export type SiteOptions = Record<string, boolean | string | number>;

export const CHAIN_OPTION_MAP: Record<number, keyof SiteOptions> = {
  4663: "chain_robinhood",
  1: "chain_ethereum",
  8453: "chain_base",
};

export const DEFAULT_SITE_OPTIONS: SiteOptions = {};
