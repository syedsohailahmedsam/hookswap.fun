"use client";

export function StatsStrip() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-8">
      {["Volume", "Tokens", "Hooks", "Trades"].map((label) => (
        <div key={label} className="rounded-xl border border-gray-800 p-4 text-center">
          <div className="text-sm text-gray-400">{label}</div>
          <div className="text-xl font-bold mt-1">—</div>
        </div>
      ))}
    </div>
  );
}
