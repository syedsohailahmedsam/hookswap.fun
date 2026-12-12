import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ quote: null });
}

export async function POST() {
  return NextResponse.json({ swap: null });
}
