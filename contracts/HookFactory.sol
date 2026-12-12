// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title HookFactory
 * @notice Factory for deploying LaunchHook / ConfigurableHook / LayeredHook instances.
 *         Full implementation (~29k) is in the original source zip.
 */
contract HookFactory is Ownable {
    address public launchHookImpl;
    address public feeRouter;
    uint256 public creationFeeWei;

    event HookCreated(address indexed hook, address indexed creator, bytes32 salt);
    event ImplementationUpdated(address indexed impl);

    constructor(address feeRouter_, uint256 creationFeeWei_) Ownable(msg.sender) {
        feeRouter = feeRouter_;
        creationFeeWei = creationFeeWei_;
    }

    function setLaunchHookImpl(address impl) external onlyOwner {
        launchHookImpl = impl;
        emit ImplementationUpdated(impl);
    }

    // createHook(salt, initData) deploys via CREATE2 and initializes strategy/fees
}
