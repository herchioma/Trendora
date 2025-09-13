// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract TrendoraIDO is Ownable {
    ERC20 public token;          // The token being sold
    uint256 public tokenPrice;   // Price per token in wei
    uint256 public tokensSold;   // Total tokens sold

    event TokensPurchased(address buyer, uint256 amount);

    // Fix: Pass msg.sender to Ownable constructor
    constructor(address tokenAddress, uint256 _tokenPrice) Ownable(msg.sender) {
        token = ERC20(tokenAddress);
        tokenPrice = _tokenPrice;
    }

    // Buy tokens function
    function buyTokens(uint256 amount) external payable {
        require(msg.value == amount * tokenPrice, "Incorrect ETH sent");
        require(token.balanceOf(address(this)) >= amount, "Not enough tokens in contract");

        tokensSold += amount;
        token.transfer(msg.sender, amount);

        emit TokensPurchased(msg.sender, amount);
    }

    // Owner can withdraw ETH collected
    function withdrawFunds() external onlyOwner {
        payable(owner()).transfer(address(this).balance);
    }

    // Owner can adjust token price
    function setTokenPrice(uint256 _newPrice) external onlyOwner {
        tokenPrice = _newPrice;
    }
}