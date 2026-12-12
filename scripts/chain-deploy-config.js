/**
 * Shared chain deploy configuration used by oneshot and mechanics scripts.
 */
module.exports = {
  // Per-network addresses for WETH, routers, position managers, explorers, etc.
  // Full config map is in the original source.
  networks: {
    robinhood: {
      chainId: 4663,
      // weth, v3PositionManager, v3SwapRouter, v4PoolManager, ...
    },
  },
};
