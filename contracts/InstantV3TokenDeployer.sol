// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {Ownable2Step} from "@openzeppelin/contracts/access/Ownable2Step.sol";

/**
 * @title InstantV3TokenDeployer
 * @notice Holds InstantV3Token creation bytecode so the factory stays under EIP-170.
 */
contract InstantV3TokenDeployer is Ownable2Step {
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

    // deploy(...) creates InstantV3Token with name, symbol, supply, fees, etc.
}
