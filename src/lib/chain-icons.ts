export const CHAIN_ICON_PATH: Record<number, string> = {
  1: "/chains/ethereum.png",
  8453: "/chains/base.png",
  42161: "/chains/arbitrum.png",
  4663: "/chains/robinhood.png",
  56: "/chains/bsc.png",
};

export function chainIcon(chainId: number): string {
  return CHAIN_ICON_PATH[chainId] || "/chains/generic.png";
}
