export type ChainTheme = "robinhood" | "stable" | "eth" | "bnb" | "default";

export function chainThemeById(chainId: number): ChainTheme {
  if (chainId === 4663) return "robinhood";
  if (chainId === 988) return "stable";
  if (chainId === 56) return "bnb";
  if ([1, 8453, 42161, 10, 11155111].includes(chainId)) return "eth";
  return "default";
}
