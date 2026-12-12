import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ available: true });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  return NextResponse.json({ ok: true, slug: body?.slug ?? null });
}
