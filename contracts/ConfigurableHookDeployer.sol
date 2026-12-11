// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

contract ConfigurableHookDeployer is Ownable {
    error ZeroAddress();
    address public implementation;
    event ImplementationSet(address indexed impl);

    constructor(address impl) Ownable(msg.sender) {
        if (impl == address(0)) revert ZeroAddress();
        implementation = impl;
        emit ImplementationSet(impl);
    }

    function setImplementation(address impl) external onlyOwner {
        if (impl == address(0)) revert ZeroAddress();
        implementation = impl;
        emit ImplementationSet(impl);
    }
}
