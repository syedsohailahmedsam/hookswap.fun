"use client";

export function TradePanel({ token }: { token?: string }) {
  return (
    <div className="rounded-xl border border-gray-800 p-6 space-y-4">
      <h3 className="text-lg font-semibold">Trade</h3>
      <div className="text-sm text-gray-400">
        {token ? `Trading ${token.slice(0, 10)}…` : "Select a token"}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <button className="btn-primary">Buy</button>
        <button className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg">Sell</button>
      </div>
    </div>
  );
}
