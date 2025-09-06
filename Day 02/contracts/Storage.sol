// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

// Uncomment this line to use console.log
// import "hardhat/console.sol";

contract Storage {
    address public owner;
    int public num1;
    
    constructor () {
        owner = msg.sender;
    }

    modifier onlyOwner () {
        require(msg.sender == owner, "You're not owner");
        _;
    }

    function increment() public onlyOwner returns(int){
        num1++;
        return num1;
    }

    function decrement() public onlyOwner returns(int){
        num1--;
        return num1;
    }

}
