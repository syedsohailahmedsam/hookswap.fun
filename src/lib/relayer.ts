/** Relayer client for gasless / meta-tx paths. Full implementation in original source. */
export async function relaySwap(_body: unknown) {
  const res = await fetch("/api/relay/swap", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(_body),
  });
  return res.json();
}
