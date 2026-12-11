// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC721Enumerable} from "@openzeppelin/contracts/token/ERC721/extensions/ERC721Enumerable.sol";
import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {ERC2981} from "@openzeppelin/contracts/token/common/ERC2981.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {Strings} from "@openzeppelin/contracts/utils/Strings.sol";

interface IActivationClearer {
    function clearActivation(uint256 tokenId) external;
}

/**
 * @title BrokersNFT
 * @notice NFT collection for Brokers / Hookers with mint, royalty, and activation support.
 */
contract BrokersNFT is ERC721Enumerable, ERC2981, Ownable, Pausable, ReentrancyGuard {
    using Strings for uint256;

    error ZeroAddress();
    error SoldOut();
    error IncorrectPayment();

    uint256 public mintPrice;
    uint256 public maxSupply;
    uint256 private _nextId = 1;
    address public feeReceiver;
    address public activationManager;
    string private _baseTokenURI;

    event MintPriceSet(uint256 price);
    event FeeReceiverSet(address indexed receiver);
    event ActivationManagerSet(address indexed manager);
    event BrokerMinted(address indexed to, uint256 indexed tokenId, uint256 price);

    constructor(
        string memory name_,
        string memory symbol_,
        string memory baseURI_,
        uint256 mintPrice_,
        uint256 maxSupply_,
        address feeReceiver_
    ) ERC721(name_, symbol_) Ownable(msg.sender) {
        _baseTokenURI = baseURI_;
        mintPrice = mintPrice_;
        maxSupply = maxSupply_;
        feeReceiver = feeReceiver_;
        if (feeReceiver_ != address(0)) {
            _setDefaultRoyalty(feeReceiver_, 666); // 6.66%
        }
    }

    function mint(uint256 qty) external payable whenNotPaused nonReentrant {
        if (qty == 0) revert IncorrectPayment();
        if (_nextId + qty - 1 > maxSupply) revert SoldOut();
        if (msg.value < mintPrice * qty) revert IncorrectPayment();

        if (feeReceiver != address(0) && msg.value > 0) {
            (bool ok, ) = feeReceiver.call{value: msg.value}("");
            require(ok, "fee transfer failed");
        }

        for (uint256 i; i < qty; ) {
            uint256 id = _nextId++;
            _safeMint(msg.sender, id);
            emit BrokerMinted(msg.sender, id, mintPrice);
            unchecked { ++i; }
        }
    }

    function totalMinted() external view returns (uint256) {
        return _nextId - 1;
    }

    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        _requireOwned(tokenId);
        return string(abi.encodePacked(_baseTokenURI, tokenId.toString()));
    }

    function setMintPrice(uint256 p) external onlyOwner {
        mintPrice = p;
        emit MintPriceSet(p);
    }

    function setFeeReceiver(address t) external onlyOwner {
        if (t == address(0)) revert ZeroAddress();
        feeReceiver = t;
        _setDefaultRoyalty(t, 666);
        emit FeeReceiverSet(t);
    }

    function setActivationManager(address m) external onlyOwner {
        activationManager = m;
        emit ActivationManagerSet(m);
    }

    function setBaseURI(string calldata uri) external onlyOwner {
        _baseTokenURI = uri;
    }

    function setMaxSupply(uint256 s) external onlyOwner {
        require(s >= _nextId - 1, "below current");
        maxSupply = s;
    }

    function pause() external onlyOwner { _pause(); }
    function unpause() external onlyOwner { _unpause(); }

    function supportsInterface(bytes4 interfaceId) public view override(ERC721Enumerable, ERC2981) returns (bool) {
        return super.supportsInterface(interfaceId);
    }

    function _update(address to, uint256 tokenId, address auth) internal override returns (address) {
        address from = _ownerOf(tokenId);
        address prev = super._update(to, tokenId, auth);
        if (from != address(0) && to != from && activationManager != address(0)) {
            try IActivationClearer(activationManager).clearActivation(tokenId) {}
            catch {}
        }
        return prev;
    }
}
