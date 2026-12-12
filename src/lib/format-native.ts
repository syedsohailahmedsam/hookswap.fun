import { formatEther } from "viem";

export function formatNative(wei: bigint, digits = 4): string {
  const n = parseFloat(formatEther(wei));
  if (!Number.isFinite(n)) return "—";
  return n.toLocaleString(undefined, { maximumFractionDigits: digits });
}
