export function friendlyError(err: unknown): string {
  const msg = err instanceof Error ? err.message : String(err);
  if (/user rejected/i.test(msg)) return "Transaction rejected";
  if (/insufficient funds/i.test(msg)) return "Insufficient funds";
  if (/network/i.test(msg)) return "Network error — try again";
  return msg.slice(0, 200);
}
