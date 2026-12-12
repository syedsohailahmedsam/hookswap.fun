/** Token list helpers and known addresses per chain. Full source ~14k. */
export type TokenInfo = {
  address: `0x${string}`;
  symbol: string;
  name: string;
  decimals: number;
  chainId: number;
};

export function knownTokens(_chainId: number): TokenInfo[] {
  return [];
}
