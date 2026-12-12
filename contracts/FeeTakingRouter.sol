// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

/**
 * @title FeeTakingRouter
 * @notice Router that takes a protocol fee on swaps and routes to fee receiver / hooks.
 *         Full implementation (~42k) including permit2, relayer, residual handling is in the original source.
 */
contract FeeTakingRouter is Ownable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    address public feeReceiver;
    uint256 public feeBps;
    mapping(address => bool) public allowedTargets;
    mapping(address => bool) public trustedCallers;

    event FeeTaken(address indexed token, uint256 amount, address indexed receiver);
    event TargetAllowed(address indexed target, bool allowed);

    constructor(address feeReceiver_, uint256 feeBps_) Ownable(msg.sender) {
        feeReceiver = feeReceiver_;
        feeBps = feeBps_;
    }

    function setAllowedTarget(address target, bool allowed) external onlyOwner {
        allowedTargets[target] = allowed;
        emit TargetAllowed(target, allowed);
    }

    function setTrustedCaller(address caller, bool trusted) external onlyOwner {
        trustedCallers[caller] = trusted;
    }

    // swapExactIn / swapExactOut with fee skim and optional permit2
}
