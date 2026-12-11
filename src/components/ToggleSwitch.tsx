"use client";

export function ToggleSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
}) {
  return (
    <label className="inline-flex items-center gap-2 cursor-pointer">
      {label && <span className="text-sm">{label}</span>}
      <div
        className={`w-10 h-5 rounded-full transition-colors ${checked ? "bg-blue-600" : "bg-gray-600"}`}
        onClick={() => onChange(!checked)}
      >
        <div
          className={`w-4 h-4 bg-white rounded-full mt-0.5 transition-transform ${checked ? "translate-x-5" : "translate-x-0.5"}`}
        />
      </div>
    </label>
  );
}
