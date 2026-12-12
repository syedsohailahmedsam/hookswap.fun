"use client";

export function DustConverter() {
  return (
    <div className="rounded-xl border border-gray-800 p-6 space-y-4">
      <h3 className="text-lg font-semibold">Dust Converter</h3>
      <p className="text-sm text-gray-400">
        Convert leftover dust tokens via allowlisted routers. Full UI in original source.
      </p>
      <button className="btn-primary">Sweep Dust</button>
    </div>
  );
}
