// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {IERC721} from "@openzeppelin/contracts/token/ERC721/IERC721.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title HookMarketplace
 * @notice Marketplace for buying/selling Hook NFTs with fee support.
 *         Full implementation (~15k) in original source.
 */
contract HookMarketplace is Ownable, ReentrancyGuard {
    error ZeroAddress();
    error NotListed();
    error IncorrectPrice();

    struct Listing {
        address seller;
        uint256 price;
        bool active;
    }

    mapping(address => mapping(uint256 => Listing)) public listings;
    uint256 public feeBps;
    address public feeReceiver;

    event Listed(address indexed nft, uint256 indexed tokenId, address seller, uint256 price);
    event Sold(address indexed nft, uint256 indexed tokenId, address buyer, uint256 price);
    event Cancelled(address indexed nft, uint256 indexed tokenId);

    constructor(address feeReceiver_, uint256 feeBps_) Ownable(msg.sender) {
        feeReceiver = feeReceiver_;
        feeBps = feeBps_;
    }

    function list(address nft, uint256 tokenId, uint256 price) external nonReentrant {
        IERC721(nft).transferFrom(msg.sender, address(this), tokenId);
        listings[nft][tokenId] = Listing(msg.sender, price, true);
        emit Listed(nft, tokenId, msg.sender, price);
    }

    function buy(address nft, uint256 tokenId) external payable nonReentrant {
        Listing memory l = listings[nft][tokenId];
        if (!l.active) revert NotListed();
        if (msg.value < l.price) revert IncorrectPrice();
        delete listings[nft][tokenId];

        uint256 fee = (l.price * feeBps) / 10_000;
        if (fee > 0 && feeReceiver != address(0)) {
            (bool ok, ) = feeReceiver.call{value: fee}("");
            require(ok);
        }
        (bool ok2, ) = l.seller.call{value: l.price - fee}("");
        require(ok2);

        IERC721(nft).transferFrom(address(this), msg.sender, tokenId);
        emit Sold(nft, tokenId, msg.sender, l.price);
    }

    function cancel(address nft, uint256 tokenId) external nonReentrant {
        Listing memory l = listings[nft][tokenId];
        require(l.seller == msg.sender, "not seller");
        delete listings[nft][tokenId];
        IERC721(nft).transferFrom(address(this), msg.sender, tokenId);
        emit Cancelled(nft, tokenId);
    }
}
