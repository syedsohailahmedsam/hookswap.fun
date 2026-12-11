// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract MockPermit2 {
    // Minimal Permit2 mock for testing
    function permitTransferFrom(
        address /*from*/,
        address /*to*/,
        uint256 /*amount*/,
        address /*token*/
    ) external pure {}
}
