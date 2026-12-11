"use client";

export function PairAssetSelect({
  label,
  value,
  onChange,
}: {
  label: string;
  value?: string;
  onChange?: (v: string) => void;
}) {
  return (
    <div className="space-y-1">
      <label className="text-sm text-gray-400">{label}</label>
      <input
        className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm font-mono"
        placeholder="0x..."
        value={value || ""}
        onChange={(e) => onChange?.(e.target.value)}
      />
    </div>
  );
}
