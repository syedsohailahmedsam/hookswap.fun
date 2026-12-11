// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {IHookStrategy} from "../interfaces/IHookStrategy.sol";
import {IERC721} from "@openzeppelin/contracts/token/ERC721/IERC721.sol";

/**
 * @title NFTGatedStrategy
 * @notice Only allows swaps if the sender holds a required NFT.
 */
contract NFTGatedStrategy is IHookStrategy {
    IERC721 public immutable gateNFT;

    error NotNFTHolder();

    constructor(address nft) {
        gateNFT = IERC721(nft);
    }

    function beforeSwap(address sender, address, uint256, bytes calldata) external view override returns (bytes4) {
        if (gateNFT.balanceOf(sender) == 0) revert NotNFTHolder();
        return IHookStrategy.beforeSwap.selector;
    }

    function afterSwap(address, address, uint256, uint256, bytes calldata) external pure override returns (bytes4) {
        return IHookStrategy.afterSwap.selector;
    }
}
