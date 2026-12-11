import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ name: "HookSwap", version: "0.1.0" });
}
