"use client";

import { HookersPortfolioStrip } from "./HookersPortfolioStrip";
import { HookersNavLinks } from "./HookersNavLinks";

export function HookersPanel() {
  return (
    <div className="space-y-6">
      <HookersNavLinks />
      <HookersPortfolioStrip />
      <div className="rounded-xl border border-gray-800 p-8 text-center text-gray-500">
        Mint, activate, and manage Hooker NFTs — full panel in original source
      </div>
    </div>
  );
}
