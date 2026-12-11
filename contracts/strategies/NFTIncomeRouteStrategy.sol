// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {IHookStrategy} from "../interfaces/IHookStrategy.sol";

/**
 * @title NFTIncomeRouteStrategy
 * @notice Routes a portion of swap fees to NFT income market holders.
 */
contract NFTIncomeRouteStrategy is IHookStrategy {
    address public immutable incomeMarket;
    uint256 public feeBps;

    constructor(address market, uint256 bps) {
        incomeMarket = market;
        feeBps = bps;
    }

    function beforeSwap(address, address, uint256, bytes calldata) external pure override returns (bytes4) {
        return IHookStrategy.beforeSwap.selector;
    }

    function afterSwap(address, address, uint256, uint256, bytes calldata) external pure override returns (bytes4) {
        return IHookStrategy.afterSwap.selector;
    }
}
