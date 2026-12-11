"use client";

import { HooksBrowsePanel } from "@/components/HooksBrowsePanel";

export default function HooksPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Hooks Marketplace</h1>
      <p className="text-gray-400 mb-8">
        Browse, launch, and manage Uniswap V4 style hooks and token launches.
      </p>
      <HooksBrowsePanel />
    </div>
  );
}
