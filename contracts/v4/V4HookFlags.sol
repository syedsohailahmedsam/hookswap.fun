// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

library V4HookFlags {
    uint160 internal constant BEFORE_SWAP = 1 << 7;
    uint160 internal constant AFTER_SWAP = 1 << 6;
    uint160 internal constant BEFORE_ADD_LIQUIDITY = 1 << 5;
    uint160 internal constant AFTER_ADD_LIQUIDITY = 1 << 4;
    uint160 internal constant BEFORE_REMOVE_LIQUIDITY = 1 << 3;
    uint160 internal constant AFTER_REMOVE_LIQUIDITY = 1 << 2;
    uint160 internal constant BEFORE_DONATE = 1 << 1;
    uint160 internal constant AFTER_DONATE = 1 << 0;
}
