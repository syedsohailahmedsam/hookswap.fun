"use client";

const FEE_TIERS = [
  { label: "0.01%", value: 100 },
  { label: "0.05%", value: 500 },
  { label: "0.3%", value: 3000 },
  { label: "1%", value: 10000 },
];

export function FeeAmount({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex gap-2 flex-wrap">
      {FEE_TIERS.map((t) => (
        <button
          key={t.value}
          className={`px-3 py-1 rounded text-sm border ${
            value === t.value
              ? "border-blue-500 bg-blue-500/20 text-blue-400"
              : "border-gray-600 text-gray-400 hover:border-gray-400"
          }`}
          onClick={() => onChange(t.value)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
