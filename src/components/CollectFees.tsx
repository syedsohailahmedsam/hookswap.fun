"use client";

export function CollectFees() {
  return (
    <div className="rounded-xl border border-gray-800 p-6">
      <h3 className="text-lg font-semibold mb-3">Collect Fees</h3>
      <p className="text-sm text-gray-400 mb-4">
        Claim accumulated protocol or hook fees for the connected account.
      </p>
      <button className="btn-primary" disabled>
        Collect
      </button>
    </div>
  );
}
