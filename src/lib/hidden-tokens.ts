/** Tokens hidden from default lists (scam / test). Full set in original source. */
export const HIDDEN_TOKENS = new Set<string>([]);

export function isHiddenToken(address: string): boolean {
  return HIDDEN_TOKENS.has(address.toLowerCase());
}
