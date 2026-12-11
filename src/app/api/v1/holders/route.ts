import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ holders: [], updatedAt: new Date().toISOString() });
}
