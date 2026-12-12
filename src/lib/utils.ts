import { clsx, type ClassValue } from "clsx";
import { formatUnits, parseUnits } from "viem";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatNumber(n: number | string, digits = 2): string {
  const num = typeof n === "string" ? parseFloat(n) : n;
  if (!Number.isFinite(num)) return "—";
  if (Math.abs(num) !== 0 && Math.abs(num) < 1e-8) {
    return num.toLocaleString(undefined, { maximumSignificantDigits: 8 });
  }
  return num.toLocaleString(undefined, {
    maximumFractionDigits: Math.min(Math.max(digits, 0), 18),
    minimumFractionDigits: 0,
  });
}

export function formatTokenAmount(value: bigint, decimals = 18, digits = 4): string {
  const s = formatUnits(value, decimals);
  const n = parseFloat(s);
  return formatNumber(n, digits);
}

export function parseTokenAmount(value: string, decimals = 18): bigint {
  const cleaned = value.trim();
  if (!cleaned || cleaned === ".") return 0n;
  return parseUnits(cleaned, decimals);
}

export function pct(bps: number | bigint): string {
  return (Number(bps) / 100).toFixed(1) + "%";
}

export function timeAgo(ts: number): string {
  const s = Math.floor(Date.now() / 1000 - ts);
  if (s < 60) return `${s}s ago`;
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
}

export function shortAddress(addr: string, n = 4): string {
  if (!addr || addr.length < 10) return addr;
  return `${addr.slice(0, 2 + n)}…${addr.slice(-n)}`;
}
