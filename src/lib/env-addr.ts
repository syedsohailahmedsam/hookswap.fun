import { getAddress } from "viem";

function normalize(addr: string): `0x${string}` {
  const t = addr.trim();
  if (!/^0x[a-fA-F0-9]{40}$/.test(t)) {
    throw new Error(`Not a 20-byte hex address: ${addr}`);
  }
  return getAddress(t.toLowerCase() as `0x${string}`);
}

export function envAddr(
  value: string | undefined | null,
  fallback: `0x${string}`
): `0x${string}` {
  const t = (value || "").trim();
  try {
    if (/^0x[a-fA-F0-9]{40}$/.test(t)) return normalize(t);
  } catch {
    /* fall through */
  }
  return normalize(fallback);
}
