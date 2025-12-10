// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC721/IERC721.sol";
import "@openzeppelin/contracts/token/ERC721/IERC721Receiver.sol";

/**
 * @title MyNFTMarketplace
 * @dev MyToken(ERC-20)으로만 MyNFT(ERC-721)를 거래하는 마켓플
 */
contract MyNFTMarketplace is Ownable, IERC721Receiver {
    IERC20 private immutable tokenContract; // 결제 토큰 (MyToken)
    IERC721 private immutable nftContract;  // NFT (MyNFT)

    struct Listing {
        uint256 price;
        address seller;
        bool isListed;
    }

    mapping(uint256 => Listing) public listings;

    uint256 public feePercentage = 100; // 1%
    uint256 private constant FEE_DENOMINATOR = 10000;
    address public feeRecipient;

    event NFTListed(uint256 indexed tokenId, address indexed seller, uint256 price);
    event NFTBought(uint256 indexed tokenId, address indexed buyer, uint256 price);
    event ListingCancelled(uint256 indexed tokenId, address indexed seller);
    event FeePercentageUpdated(uint256 newFeePercentage);

    constructor(
        address _tokenAddress,
        address _nftAddress,
        address _feeRecipient,
        uint256 initialFeePercentage
    ) Ownable(msg.sender) {
        require(_tokenAddress != address(0), "Zero token address");
        require(_nftAddress != address(0), "Zero nft address");
        require(_feeRecipient != address(0), "Zero fee address");
        require(initialFeePercentage <= FEE_DENOMINATOR, "Fee too high");

        tokenContract = IERC20(_tokenAddress);
        nftContract = IERC721(_nftAddress);
        feeRecipient = _feeRecipient;
        feePercentage = initialFeePercentage;
    }

    function setFeePercentage(uint256 _newFeePercentage) external onlyOwner {
        require(_newFeePercentage <= FEE_DENOMINATOR, "Fee too high");
        feePercentage = _newFeePercentage;
        emit FeePercentageUpdated(_newFeePercentage);
    }

    /// NFT 판매 등록
    function listNFT(uint256 _tokenId, uint256 _price) external {
        require(_price > 0, "Price must be > 0");
        require(nftContract.ownerOf(_tokenId) == msg.sender, "Not owner");
        require(
            nftContract.isApprovedForAll(msg.sender, address(this)) ||
                nftContract.getApproved(_tokenId) == address(this),
            "Marketplace not approved"
        );

        listings[_tokenId] = Listing({
            price: _price,
            seller: msg.sender,
            isListed: true
        });

        emit NFTListed(_tokenId, msg.sender, _price);
    }

    /// 리스팅된 NFT 구매 (MyToken으로만)
    function buyNFT(uint256 _tokenId) external {
        Listing storage listing = listings[_tokenId];
        require(listing.isListed, "Not listed");
        require(msg.sender != listing.seller, "Own NFT");

        uint256 salePrice = listing.price;
        address seller = listing.seller;

        require(tokenContract.balanceOf(msg.sender) >= salePrice, "Insufficient token");

        uint256 feeAmount = (salePrice * feePercentage) / FEE_DENOMINATOR;
        uint256 sellerAmount = salePrice - feeAmount;

        // MyToken 전송: buyer -> seller, feeRecipient
        tokenContract.transferFrom(msg.sender, seller, sellerAmount);
        if (feeAmount > 0) {
            tokenContract.transferFrom(msg.sender, feeRecipient, feeAmount);
        }

        // NFT 전송: seller -> buyer
        nftContract.safeTransferFrom(seller, msg.sender, _tokenId);

        delete listings[_tokenId];

        emit NFTBought(_tokenId, msg.sender, salePrice);
    }

    /// 리스팅 취소
    function cancelListing(uint256 _tokenId) external {
        Listing storage listing = listings[_tokenId];
        require(listing.isListed, "Not listed");
        require(listing.seller == msg.sender, "Not seller");

        delete listings[_tokenId];

        emit ListingCancelled(_tokenId, msg.sender);
    }

    function getListing(uint256 _tokenId)
        external
        view
        returns (uint256 price, address seller, bool isListed)
    {
        Listing storage listing = listings[_tokenId];
        return (listing.price, listing.seller, listing.isListed);
    }

    // Marketplace로 직접 NFT 보내는 것 막기
    function onERC721Received(
        address,
        address,
        uint256,
        bytes calldata
    ) external pure override returns (bytes4) {
        revert("Marketplace does not accept NFTs");
    }
}
