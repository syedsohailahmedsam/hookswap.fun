/** Live trade / launch feed helpers. Full source ~26k. */
export async function fetchTrending() {
  const res = await fetch("/api/trending");
  if (!res.ok) return [];
  const data = await res.json();
  return data.tokens ?? [];
}
