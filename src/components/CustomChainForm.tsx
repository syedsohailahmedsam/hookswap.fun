"use client";

import { useState } from "react";

export function CustomChainForm() {
  const [rpc, setRpc] = useState("");
  const [chainId, setChainId] = useState("");

  return (
    <div className="rounded-xl border border-gray-800 p-6 space-y-3">
      <h3 className="font-semibold">Add Custom Chain</h3>
      <input
        className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm"
        placeholder="Chain ID"
        value={chainId}
        onChange={(e) => setChainId(e.target.value)}
      />
      <input
        className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm"
        placeholder="RPC URL"
        value={rpc}
        onChange={(e) => setRpc(e.target.value)}
      />
      <button className="btn-primary text-sm">Add Network</button>
    </div>
  );
}
