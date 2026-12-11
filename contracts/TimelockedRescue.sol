// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {Ownable2Step} from "@openzeppelin/contracts/access/Ownable2Step.sol";

/**
 * @title TimelockedRescue
 * @notice Provides a 2-day delay for native ETH rescue operations.
 */
contract TimelockedRescue is Ownable2Step {
    error ZeroAddress();
    error TooEarly();
    error NoPending();

    uint256 public constant DELAY = 2 days;

    struct Rescue {
        address payable to;
        uint256 amount;
        uint256 eta;
    }

    Rescue public pendingRescue;

    event RescueQueued(address indexed to, uint256 amount, uint256 eta);
    event RescueExecuted(address indexed to, uint256 amount);
    event RescueCancelled();

    constructor() Ownable(msg.sender) {}

    function queueRescue(address payable to, uint256 amount) external onlyOwner {
        if (to == address(0)) revert ZeroAddress();
        uint256 eta = block.timestamp + DELAY;
        pendingRescue = Rescue({to: to, amount: amount, eta: eta});
        emit RescueQueued(to, amount, eta);
    }

    function executeRescue() external onlyOwner {
        Rescue memory r = pendingRescue;
        if (r.eta == 0) revert NoPending();
        if (block.timestamp < r.eta) revert TooEarly();
        delete pendingRescue;
        (bool ok, ) = r.to.call{value: r.amount}("");
        require(ok, "transfer failed");
        emit RescueExecuted(r.to, r.amount);
    }

    function cancelRescue() external onlyOwner {
        delete pendingRescue;
        emit RescueCancelled();
    }

    receive() external payable {}
}
