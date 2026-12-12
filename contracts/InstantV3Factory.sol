// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title InstantV3Factory
 * @notice Factory for Instant V3 style tokens and Uniswap V3 pool seeding.
 *         Full implementation (~52k) is in the original source zip.
 */
contract InstantV3Factory is Ownable {
    address public tokenDeployer;
    address public positionManager;
    address public weth;
    uint256 public launchFeeWei;

    event TokenLaunched(address indexed token, address indexed creator, address pool);

    constructor(address positionManager_, address weth_, uint256 launchFeeWei_) Ownable(msg.sender) {
        positionManager = positionManager_;
        weth = weth_;
        launchFeeWei = launchFeeWei_;
    }

    function setTokenDeployer(address d) external onlyOwner {
        tokenDeployer = d;
    }

    // launch(name, symbol, supply, feeTier, ...) deploys token + seeds V3 liquidity
}
