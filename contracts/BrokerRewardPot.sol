// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

/**
 * @title BrokerRewardPot
 * @notice Holds and distributes rewards for Broker NFT holders.
 */
contract BrokerRewardPot is Ownable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    error ZeroAddress();

    event RewardsDeposited(address indexed token, uint256 amount);
    event RewardsClaimed(address indexed user, address indexed token, uint256 amount);

    constructor() Ownable(msg.sender) {}

    function depositRewards(address token, uint256 amount) external nonReentrant {
        if (token == address(0)) revert ZeroAddress();
        IERC20(token).safeTransferFrom(msg.sender, address(this), amount);
        emit RewardsDeposited(token, amount);
    }

    function claim(address token, address to, uint256 amount) external onlyOwner nonReentrant {
        if (to == address(0)) revert ZeroAddress();
        IERC20(token).safeTransfer(to, amount);
        emit RewardsClaimed(to, token, amount);
    }

    receive() external payable {}
}
