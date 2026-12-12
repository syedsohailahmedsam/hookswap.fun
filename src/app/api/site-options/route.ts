import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    features: {},
    updatedAt: new Date().toISOString(),
  });
}
