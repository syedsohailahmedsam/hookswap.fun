"use client";

export function TokenSelect({
  value,
  onChange,
  label = "Token",
}: {
  value?: string;
  onChange?: (v: string) => void;
  label?: string;
}) {
  return (
    <div className="space-y-1">
      <label className="text-sm text-gray-400">{label}</label>
      <input
        className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm font-mono"
        placeholder="Search or paste address"
        value={value || ""}
        onChange={(e) => onChange?.(e.target.value)}
      />
    </div>
  );
}
