// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title NFTIncomeMarket
 * @notice Fractional / income-sharing market for NFTs that receive routed fees.
 *         Full implementation (~50k) is in the original source zip.
 */
contract NFTIncomeMarket is Ownable, ReentrancyGuard {
    struct Listing {
        address nft;
        uint256 tokenId;
        address seller;
        uint256 price;
        bool active;
    }

    mapping(bytes32 => Listing) public listings;
    address public feeReceiver;
    uint256 public feeBps;

    event Listed(bytes32 indexed id, address nft, uint256 tokenId, uint256 price);
    event Purchased(bytes32 indexed id, address buyer);
    event IncomeClaimed(address indexed account, uint256 amount);

    constructor(address feeReceiver_, uint256 feeBps_) Ownable(msg.sender) {
        feeReceiver = feeReceiver_;
        feeBps = feeBps_;
    }

    // list / buy / claimIncome / fractionalize logic in full source
}
