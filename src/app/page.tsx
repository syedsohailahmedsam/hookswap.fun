"use client";

import Link from "next/link";
import { StatsStrip } from "@/components/StatsStrip";
import { TrendingCarousel } from "@/components/TrendingCarousel";
import { PopularTokensPanel } from "@/components/PopularTokensPanel";

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">HookSwap.fun</h1>
        <p className="text-lg text-gray-600 mb-6">
          Launch tokens with Uniswap V4 hooks, bonding curves, and NFT income markets.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/hooks" className="btn-primary">Browse Hooks</Link>
          <Link href="/brokers" className="btn-secondary">Brokers NFT</Link>
        </div>
      </section>
      <StatsStrip />
      <TrendingCarousel />
      <PopularTokensPanel />
    </div>
  );
}
