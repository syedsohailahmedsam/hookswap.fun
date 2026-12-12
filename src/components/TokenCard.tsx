"use client";

import Link from "next/link";

export function TokenCard({
  address,
  name,
  symbol,
}: {
  address: string;
  name?: string;
  symbol?: string;
}) {
  return (
    <Link
      href={`/token/${address}`}
      className="block rounded-xl border border-gray-800 p-4 hover:border-gray-600 transition"
    >
      <div className="font-semibold">{name || symbol || "Token"}</div>
      <div className="text-xs font-mono text-gray-500 mt-1">{address.slice(0, 10)}…</div>
    </Link>
  );
}
