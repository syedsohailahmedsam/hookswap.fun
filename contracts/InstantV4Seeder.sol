// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title InstantV4Seeder
 * @notice Seeds initial liquidity for Instant V4 launches.
 *         Full implementation (~11k) in original source.
 */
contract InstantV4Seeder is Ownable {
    address public factory;
    address public poolManager;

    event Seeded(address indexed token, address indexed pool, uint256 amount);

    constructor(address poolManager_) Ownable(msg.sender) {
        poolManager = poolManager_;
    }

    function setFactory(address f) external onlyOwner {
        factory = f;
    }

    // seed(...) adds liquidity via V4 PoolManager / PositionManager
}
