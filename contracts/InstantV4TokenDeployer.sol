// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title InstantV4TokenDeployer
 * @notice Deploys Instant V4 style tokens under factory control.
 */
contract InstantV4TokenDeployer is Ownable {
    error ZeroAddress();
    error NotFactory();

    address public factory;

    event FactoryUpdated(address indexed previous, address indexed next);
    event TokenDeployed(address indexed token, address indexed creator);

    constructor() Ownable(msg.sender) {}

    function setFactory(address factory_) external onlyOwner {
        if (factory_ == address(0)) revert ZeroAddress();
        emit FactoryUpdated(factory, factory_);
        factory = factory_;
    }

    // deploy function would create the token with V4-specific parameters
}
