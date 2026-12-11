import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ tokens: [], updatedAt: new Date().toISOString() });
}
