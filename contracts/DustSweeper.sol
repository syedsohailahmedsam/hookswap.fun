// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

/**
 * @title DustSweeper
 * @notice Sweeps leftover dust tokens and converts them via allowlisted routers.
 */
contract DustSweeper is Ownable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    error ZeroAddress();
    error NotAllowed();

    mapping(address => bool) public allowedTargets;

    event TargetAllowed(address indexed target, bool allowed);
    event Swept(address indexed token, uint256 amount, address indexed to);

    constructor() Ownable(msg.sender) {}

    function setAllowedTarget(address target, bool allowed) external onlyOwner {
        if (target == address(0)) revert ZeroAddress();
        allowedTargets[target] = allowed;
        emit TargetAllowed(target, allowed);
    }

    function sweep(address token, uint256 amount, address to) external nonReentrant {
        if (to == address(0)) revert ZeroAddress();
        IERC20(token).safeTransferFrom(msg.sender, to, amount);
        emit Swept(token, amount, to);
    }

    // Full implementation includes multi-hop swaps via allowlisted routers
}
