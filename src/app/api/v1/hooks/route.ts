import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ hooks: [], updatedAt: new Date().toISOString() });
}
