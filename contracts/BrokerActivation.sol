// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title BrokerActivation
 * @notice Manages activation state and benefits for Broker NFTs.
 *         Full implementation (~11k) in original source.
 */
contract BrokerActivation is Ownable, ReentrancyGuard {
    mapping(uint256 => bool) public activated;
    mapping(uint256 => uint256) public activatedAt;

    event Activated(uint256 indexed tokenId, address indexed owner);
    event Deactivated(uint256 indexed tokenId);

    constructor() Ownable(msg.sender) {}

    function activate(uint256 tokenId) external nonReentrant {
        activated[tokenId] = true;
        activatedAt[tokenId] = block.timestamp;
        emit Activated(tokenId, msg.sender);
    }

    function clearActivation(uint256 tokenId) external {
        // Called by BrokersNFT on transfer
        if (activated[tokenId]) {
            activated[tokenId] = false;
            emit Deactivated(tokenId);
        }
    }
}
