"use client";

export function HooksDocsPanel() {
  return (
    <div className="rounded-xl border border-gray-800 p-6">
      <h3 className="text-lg font-semibold mb-3">Hooks Documentation</h3>
      <p className="text-sm text-gray-400">
        Learn how to build, deploy, and manage Uniswap V4 style hooks on HookSwap.
      </p>
      <ul className="mt-4 space-y-2 text-sm text-blue-400">
        <li>Launch a token with custom hooks</li>
        <li>Fee routing and revenue share</li>
        <li>NFT-gated strategies</li>
        <li>Anti-snipe and deflationary mechanics</li>
      </ul>
    </div>
  );
}
