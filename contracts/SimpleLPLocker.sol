// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {IERC721} from "@openzeppelin/contracts/token/ERC721/IERC721.sol";

/**
 * @title SimpleLPLocker
 * @notice Locks Uniswap V3/V4 LP NFTs for a duration.
 */
contract SimpleLPLocker is Ownable {
    struct Lock {
        address owner;
        uint256 unlockTime;
    }

    mapping(address => mapping(uint256 => Lock)) public locks;

    event Locked(address indexed nft, uint256 indexed tokenId, address owner, uint256 unlockTime);
    event Unlocked(address indexed nft, uint256 indexed tokenId, address owner);

    constructor() Ownable(msg.sender) {}

    function lock(address nft, uint256 tokenId, uint256 duration) external {
        IERC721(nft).transferFrom(msg.sender, address(this), tokenId);
        locks[nft][tokenId] = Lock(msg.sender, block.timestamp + duration);
        emit Locked(nft, tokenId, msg.sender, block.timestamp + duration);
    }

    function unlock(address nft, uint256 tokenId) external {
        Lock memory l = locks[nft][tokenId];
        require(l.owner == msg.sender, "not owner");
        require(block.timestamp >= l.unlockTime, "locked");
        delete locks[nft][tokenId];
        IERC721(nft).transferFrom(address(this), msg.sender, tokenId);
        emit Unlocked(nft, tokenId, msg.sender);
    }
}
