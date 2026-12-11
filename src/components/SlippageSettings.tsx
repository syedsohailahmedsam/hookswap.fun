"use client";

const PRESETS = [0.1, 0.5, 1.0];

export function SlippageSettings({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-gray-400">Slippage</span>
      {PRESETS.map((p) => (
        <button
          key={p}
          className={`px-2 py-0.5 rounded border ${
            value === p ? "border-blue-500 text-blue-400" : "border-gray-600 text-gray-400"
          }`}
          onClick={() => onChange(p)}
        >
          {p}%
        </button>
      ))}
      <input
        type="number"
        className="w-16 bg-gray-900 border border-gray-700 rounded px-2 py-0.5"
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        step={0.1}
        min={0}
      />
    </div>
  );
}
