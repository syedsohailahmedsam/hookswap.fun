"use client";

export function LaunchForm() {
  return (
    <div className="rounded-xl border border-gray-800 p-6 space-y-4 max-w-xl">
      <h3 className="text-lg font-semibold">Launch Token</h3>
      <input className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm" placeholder="Name" />
      <input className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm" placeholder="Symbol" />
      <textarea className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm" placeholder="Description" rows={3} />
      <button className="btn-primary w-full">Launch</button>
      <p className="text-xs text-gray-500">Full bonding-curve / Instant V3/V4 options in original source</p>
    </div>
  );
}
