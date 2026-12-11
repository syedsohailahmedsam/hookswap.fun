// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

/**
 * @title InstantV3Token
 * @notice Token created by InstantV3Factory with optional taxes and metadata.
 *         Full implementation in original source.
 */
contract InstantV3Token is ERC20 {
    address public factory;
    string public description;
    string public imageUrl;

    constructor(
        string memory name_,
        string memory symbol_,
        string memory description_,
        string memory imageUrl_,
        uint256 totalSupply_,
        address factory_
    ) ERC20(name_, symbol_) {
        description = description_;
        imageUrl = imageUrl_;
        factory = factory_;
        _mint(factory_, totalSupply_);
    }
}
