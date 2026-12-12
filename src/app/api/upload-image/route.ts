import { NextResponse } from "next/server";

export async function POST() {
  // Full version handles multipart upload to storage
  return NextResponse.json({ url: null, error: "not configured" }, { status: 501 });
}
