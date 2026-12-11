import { NextResponse } from "next/server";

export async function GET() {
  // Placeholder — full implementation queries indexer / Dune / on-chain
  return NextResponse.json({
    totalVolumeUsd: 0,
    totalTokens: 0,
    totalHooks: 0,
    totalTrades: 0,
    updatedAt: new Date().toISOString(),
  });
}
