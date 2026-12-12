import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ relay: null, status: "not configured" }, { status: 501 });
}
