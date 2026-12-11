// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

/**
 * @title DustSweeperV2
 * @notice Improved dust sweeper with multi-hop and allowlisted routers.
 *         Full implementation (~13k) in original source.
 */
contract DustSweeperV2 is Ownable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    mapping(address => bool) public allowedRouters;

    event RouterAllowed(address indexed router, bool allowed);
    event DustSwept(address indexed token, uint256 amount, address indexed recipient);

    constructor() Ownable(msg.sender) {}

    function setAllowedRouter(address router, bool allowed) external onlyOwner {
        allowedRouters[router] = allowed;
        emit RouterAllowed(router, allowed);
    }

    function sweep(address token, uint256 amount, address to) external nonReentrant {
        IERC20(token).safeTransferFrom(msg.sender, to, amount);
        emit DustSwept(token, amount, to);
    }
}
