// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {IHookStrategy} from "../interfaces/IHookStrategy.sol";

contract DeflationaryBurnStrategy is IHookStrategy {
    function beforeSwap(address, address, uint256, bytes calldata) external pure override returns (bytes4) {
        return IHookStrategy.beforeSwap.selector;
    }
    function afterSwap(address, address, uint256, uint256, bytes calldata) external pure override returns (bytes4) {
        return IHookStrategy.afterSwap.selector;
    }
}
