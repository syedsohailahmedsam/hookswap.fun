// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract MockRejectingReceiver {
    receive() external payable {
        revert("reject");
    }
    fallback() external payable {
        revert("reject");
    }
}
