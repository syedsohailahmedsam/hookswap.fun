import { NextResponse } from "next/server";

export async function GET(
  _req: Request,
  ctx: { params: Promise<{ tokenId: string }> }
) {
  const { tokenId } = await ctx.params;
  return NextResponse.json({
    name: `Hooker #${tokenId}`,
    description: "HookSwap Hooker NFT",
    image: null,
  });
}
