// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title LaunchHookDeployer
 * @notice Placeholder / thin deployer for launch hooks.
 */
contract LaunchHookDeployer is Ownable {
    error ZeroAddress();

    address public hookImplementation;

    event HookImplementationSet(address indexed impl);

    constructor(address impl) Ownable(msg.sender) {
        if (impl == address(0)) revert ZeroAddress();
        hookImplementation = impl;
        emit HookImplementationSet(impl);
    }

    function setHookImplementation(address impl) external onlyOwner {
        if (impl == address(0)) revert ZeroAddress();
        hookImplementation = impl;
        emit HookImplementationSet(impl);
    }
}
