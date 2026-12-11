// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {IERC721} from "@openzeppelin/contracts/token/ERC721/IERC721.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {IERC721Receiver} from "@openzeppelin/contracts/token/ERC721/IERC721Receiver.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title BrokerEscrow
 * @notice Escrow for Broker NFT related assets and loan collateral.
 */
contract BrokerEscrow is Ownable, ReentrancyGuard, IERC721Receiver {
    using SafeERC20 for IERC20;

    error ZeroAddress();
    error NotAuthorized();

    event NFTDeposited(address indexed nft, uint256 indexed tokenId, address indexed from);
    event NFTWithdrawn(address indexed nft, uint256 indexed tokenId, address indexed to);
    event TokenDeposited(address indexed token, uint256 amount, address indexed from);
    event TokenWithdrawn(address indexed token, uint256 amount, address indexed to);

    mapping(address => mapping(uint256 => address)) public nftOwner;

    constructor() Ownable(msg.sender) {}

    function depositNFT(address nft, uint256 tokenId) external nonReentrant {
        if (nft == address(0)) revert ZeroAddress();
        IERC721(nft).safeTransferFrom(msg.sender, address(this), tokenId);
        nftOwner[nft][tokenId] = msg.sender;
        emit NFTDeposited(nft, tokenId, msg.sender);
    }

    function withdrawNFT(address nft, uint256 tokenId, address to) external nonReentrant {
        if (to == address(0)) revert ZeroAddress();
        if (nftOwner[nft][tokenId] != msg.sender && msg.sender != owner()) revert NotAuthorized();
        delete nftOwner[nft][tokenId];
        IERC721(nft).safeTransferFrom(address(this), to, tokenId);
        emit NFTWithdrawn(nft, tokenId, to);
    }

    function depositToken(address token, uint256 amount) external nonReentrant {
        if (token == address(0)) revert ZeroAddress();
        IERC20(token).safeTransferFrom(msg.sender, address(this), amount);
        emit TokenDeposited(token, amount, msg.sender);
    }

    function withdrawToken(address token, uint256 amount, address to) external onlyOwner nonReentrant {
        if (to == address(0)) revert ZeroAddress();
        IERC20(token).safeTransfer(to, amount);
        emit TokenWithdrawn(token, amount, to);
    }

    function onERC721Received(address, address, uint256, bytes calldata) external pure returns (bytes4) {
        return this.onERC721Received.selector;
    }
}
