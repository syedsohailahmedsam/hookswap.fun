// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title TokenFactory
 * @notice Factory for bonding-curve and other launch tokens.
 *         Full implementation (~32k) in original source.
 */
contract TokenFactory is Ownable {
    address public bondingCurveDeployer;
    address public platformWallet;
    uint256 public launchFeeWei;

    event TokenCreated(address indexed token, address indexed creator, string name, string symbol);
    event DeployerUpdated(address indexed deployer);

    constructor(address platformWallet_, uint256 launchFeeWei_) Ownable(msg.sender) {
        platformWallet = platformWallet_;
        launchFeeWei = launchFeeWei_;
    }

    function setBondingCurveDeployer(address d) external onlyOwner {
        bondingCurveDeployer = d;
        emit DeployerUpdated(d);
    }

    // createToken(...) deploys via BondingCurveTokenDeployer with taxes, graduation target, etc.
}
