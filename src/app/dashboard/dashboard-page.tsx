"use client";

import { PortfolioPanel } from "@/components/PortfolioPanel";

export function DashboardPageView() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Overview</h2>
      <PortfolioPanel />
    </div>
  );
}
