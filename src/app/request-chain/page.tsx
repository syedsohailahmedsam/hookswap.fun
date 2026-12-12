"use client";

export default function RequestChainPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-lg">
      <h1 className="text-3xl font-bold mb-6">Request a Chain</h1>
      <p className="text-gray-400 mb-6">Ask the team to add support for a new network.</p>
      <div className="rounded-xl border border-gray-800 p-6 space-y-3">
        <input className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm" placeholder="Chain name / ID" />
        <input className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm" placeholder="RPC URL" />
        <button className="btn-primary w-full">Submit request</button>
      </div>
    </div>
  );
}
