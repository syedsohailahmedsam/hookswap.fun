"use client";

const CHAIN_LOGOS: Record<number, string> = {
  1: "/chains/ethereum.png",
  8453: "/chains/base.png",
  42161: "/chains/arbitrum.png",
  4663: "/chains/robinhood.png",
};

export function ChainLogo({ chainId, size = 20 }: { chainId: number; size?: number }) {
  const src = CHAIN_LOGOS[chainId] || "/chains/generic.png";
  return (
    <img
      src={src}
      alt={`Chain ${chainId}`}
      width={size}
      height={size}
      className="rounded-full"
      onError={(e) => {
        (e.target as HTMLImageElement).style.display = "none";
      }}
    />
  );
}
