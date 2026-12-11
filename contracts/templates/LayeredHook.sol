// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/**
 * @title LayeredHook
 * @notice Template for composing multiple hook behaviors.
 */
contract LayeredHook {
    address public owner;
    address[] public layers;

    constructor() {
        owner = msg.sender;
    }

    function addLayer(address layer) external {
        require(msg.sender == owner, "not owner");
        layers.push(layer);
    }
}
