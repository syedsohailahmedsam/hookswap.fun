// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IHookStrategy {
    function beforeSwap(address sender, address token, uint256 amount, bytes calldata data) external returns (bytes4);
    function afterSwap(address sender, address token, uint256 amountIn, uint256 amountOut, bytes calldata data) external returns (bytes4);
}
