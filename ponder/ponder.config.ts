import { createConfig } from "ponder";
import { http } from "viem";

/**
 * HookSwap Ponder config - indexes TokenFactory, InstantV3/V4 factories,
 * HookFactory, NFTIncomeMarket, HookNFT, etc.
 *
 * Set PONDER_RPC_URL_<chainId> to enable a network.
 * Full ABI + event wiring is in the original source (~15k).
 */
export default createConfig({
  networks: {
    // robinhood: { chainId: 4663, transport: http(process.env.PONDER_RPC_URL_4663) },
  },
  contracts: {
    // TokenFactory, InstantV3Factory, ... with ABI and start blocks
  },
});
