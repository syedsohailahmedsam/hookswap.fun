// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract MockLaunchRegistry {
    mapping(address => bool) public isLaunched;
    function setLaunched(address token, bool v) external {
        isLaunched[token] = v;
    }
}
