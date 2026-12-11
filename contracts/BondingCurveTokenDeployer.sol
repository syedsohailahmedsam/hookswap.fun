// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {Ownable2Step} from "@openzeppelin/contracts/access/Ownable2Step.sol";
import "./BondingCurveToken.sol";

/**
 * @title BondingCurveTokenDeployer
 * @notice Holds BondingCurveToken creation bytecode so TokenFactory stays under EIP-170.
 *         Only the authorized factory may deploy.
 */
contract BondingCurveTokenDeployer is Ownable2Step {
    error ZeroAddress();
    error NotFactory();

    address public factory;

    event FactoryUpdated(address indexed previous, address indexed next);
    event TokenDeployed(address indexed token, address indexed creator);

    constructor() Ownable(msg.sender) {}

    function setFactory(address factory_) external onlyOwner {
        if (factory_ == address(0)) revert ZeroAddress();
        emit FactoryUpdated(factory, factory_);
        factory = factory_;
    }

    function deploy(
        string calldata name_,
        string calldata symbol_,
        string calldata description_,
        string calldata imageUrl_,
        address creator_,
        address platformWallet_,
        address factory_,
        uint256 totalSupply_,
        uint256 graduationTarget_,
        uint256 buyTaxBps_,
        uint256 sellTaxBps_
    ) external returns (address token) {
        if (msg.sender != factory) revert NotFactory();
        token = address(
            new BondingCurveToken(
                name_,
                symbol_,
                description_,
                imageUrl_,
                creator_,
                platformWallet_,
                factory_,
                totalSupply_,
                graduationTarget_,
                buyTaxBps_,
                sellTaxBps_
            )
        );
        emit TokenDeployed(token, creator_);
    }
}
