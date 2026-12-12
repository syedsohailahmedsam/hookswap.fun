import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ feeBps: 0, feeReceiver: null });
}
