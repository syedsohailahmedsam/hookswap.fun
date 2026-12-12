import { NextResponse } from "next/server";

export async function GET() {
  // Full version fetches from oracle / CoinGecko / etc.
  return NextResponse.json({ usd: null, updatedAt: new Date().toISOString() });
}
