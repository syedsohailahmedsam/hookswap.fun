// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title HookersClockIn
 * @notice Daily/periodic clock-in rewards for Hooker NFT holders.
 *         Full implementation (~12k) in original source.
 */
contract HookersClockIn is Ownable {
    mapping(uint256 => uint256) public lastClockIn;
    uint256 public cooldown = 1 days;
    uint256 public rewardAmount;

    event ClockedIn(uint256 indexed tokenId, address indexed owner, uint256 timestamp);

    constructor(uint256 rewardAmount_) Ownable(msg.sender) {
        rewardAmount = rewardAmount_;
    }

    function clockIn(uint256 tokenId) external {
        require(block.timestamp >= lastClockIn[tokenId] + cooldown, "cooldown");
        lastClockIn[tokenId] = block.timestamp;
        emit ClockedIn(tokenId, msg.sender, block.timestamp);
        // Reward distribution logic in full source
    }

    function setCooldown(uint256 c) external onlyOwner {
        cooldown = c;
    }
}
