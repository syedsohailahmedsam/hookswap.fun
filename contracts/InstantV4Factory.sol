// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title InstantV4Factory
 * @notice Factory for Instant V4 style tokens and pools.
 *         Full implementation (~21k) in original source.
 */
contract InstantV4Factory is Ownable {
    address public tokenDeployer;
    address public seeder;
    address public poolManager;

    event TokenLaunched(address indexed token, address indexed creator);

    constructor(address poolManager_) Ownable(msg.sender) {
        poolManager = poolManager_;
    }

    function setTokenDeployer(address d) external onlyOwner {
        tokenDeployer = d;
    }

    function setSeeder(address s) external onlyOwner {
        seeder = s;
    }

    // launch(...) creates token + seeds liquidity via V4 PoolManager
}
