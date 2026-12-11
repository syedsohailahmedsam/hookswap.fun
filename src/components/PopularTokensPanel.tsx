"use client";

export function PopularTokensPanel() {
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold mb-6">Popular Tokens</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="rounded-xl border border-gray-800 p-4 text-center text-gray-500">
          Token data loads from the indexer / API
        </div>
      </div>
    </section>
  );
}
