"use client";

export function HookBuilder() {
  return (
    <div className="rounded-xl border border-gray-800 p-6 space-y-4">
      <h3 className="text-lg font-semibold">Hook Builder</h3>
      <p className="text-sm text-gray-400">
        Configure strategy, fees, anti-snipe, and launch parameters. Full UI in original source.
      </p>
      <button className="btn-primary">Build Hook</button>
    </div>
  );
}
