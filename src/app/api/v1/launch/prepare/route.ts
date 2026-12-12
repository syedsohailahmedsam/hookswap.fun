import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ prepared: false, message: "configure factory addresses" });
}
