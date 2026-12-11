"use client";

import { ChainLogo } from "./ChainLogo";

const NETWORKS = [
  { id: 1, name: "Ethereum" },
  { id: 8453, name: "Base" },
  { id: 42161, name: "Arbitrum" },
  { id: 4663, name: "Robinhood" },
];

export function NetworkSwitcher() {
  return (
    <div className="flex items-center gap-2 text-sm">
      <ChainLogo chainId={4663} size={18} />
      <select className="bg-gray-900 border border-gray-700 rounded px-2 py-1 text-sm">
        {NETWORKS.map((n) => (
          <option key={n.id} value={n.id}>{n.name}</option>
        ))}
      </select>
    </div>
  );
}
