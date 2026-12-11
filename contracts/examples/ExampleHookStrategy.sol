// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {IHookStrategy} from "../interfaces/IHookStrategy.sol";

/**
 * @title ExampleHookStrategy
 * @notice Minimal IHookStrategy sample. Point ConfigurableHook.setStrategy here
 *         when CUSTOM_STRATEGY flag is enabled.
 */
contract ExampleHookStrategy is IHookStrategy {
    function beforeSwap(address, address, uint256, bytes calldata) external pure override returns (bytes4) {
        return IHookStrategy.beforeSwap.selector;
    }
    function afterSwap(address, address, uint256, uint256, bytes calldata) external pure override returns (bytes4) {
        return IHookStrategy.afterSwap.selector;
    }
}
