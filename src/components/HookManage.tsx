"use client";

export function HookManage({ address }: { address?: string }) {
  return (
    <div className="rounded-xl border border-gray-800 p-6 space-y-4">
      <h3 className="text-lg font-semibold">Manage Hook</h3>
      <p className="font-mono text-sm text-gray-400">{address || "—"}</p>
      <p className="text-sm text-gray-500">Strategy, fees, ownership — full controls in original source.</p>
    </div>
  );
}
