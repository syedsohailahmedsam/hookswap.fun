// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {IHookStrategy} from "../interfaces/IHookStrategy.sol";

/**
 * @title ConfigurableHook
 * @notice Template hook that delegates to a pluggable IHookStrategy.
 */
contract ConfigurableHook {
    IHookStrategy public strategy;
    address public owner;

    event StrategyUpdated(address indexed strategy);

    constructor(address strategy_) {
        owner = msg.sender;
        strategy = IHookStrategy(strategy_);
    }

    function setStrategy(address strategy_) external {
        require(msg.sender == owner, "not owner");
        strategy = IHookStrategy(strategy_);
        emit StrategyUpdated(strategy_);
    }

    // Hook callbacks would call strategy.beforeSwap / afterSwap
}
