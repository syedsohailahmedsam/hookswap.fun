/** Off-chain indexer client (Ponder / custom). Full source ~22k. */
export async function fetchTokens(_chainId: number) {
  const res = await fetch("/api/v1/tokens");
  if (!res.ok) return [];
  const data = await res.json();
  return data.tokens ?? [];
}
