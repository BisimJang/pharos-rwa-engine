// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title PharosRWA (Simplified Compliance Token)
 * @dev A simplified token representing a Real-World Asset (RWA) with built-in compliance hooks.
 * Transfers are only allowed if the receiver is whitelisted in the Identity Registry.
 */

// --- Simplified ERC20 Implementation ---
contract PharosRWA {
    string public name;
    string public symbol;
    uint8 public decimals = 18;
    uint256 public totalSupply;

    address public owner;
    
    // The compliance registry: mapping of address -> isWhitelisted
    mapping(address => bool) public isWhitelisted;

    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;

    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);
    event WhitelistUpdated(address indexed account, bool isWhitelisted);

    error NotWhitelisted(address account);
    error Unauthorized();
    error InsufficientBalance();

    modifier onlyOwner() {
        if (msg.sender != owner) revert Unauthorized();
        _;
    }

    constructor(string memory _name, string memory _symbol, uint256 initialSupply) {
        name = _name;
        symbol = _symbol;
        owner = msg.sender;
        
        // Owner is whitelisted by default
        isWhitelisted[msg.sender] = true;
        
        _mint(msg.sender, initialSupply * 10**uint256(decimals));
    }

    // --- Compliance Hooks ---
    
    function setWhitelistStatus(address account, bool status) external onlyOwner {
        isWhitelisted[account] = status;
        emit WhitelistUpdated(account, status);
    }

    function _beforeTokenTransfer(address from, address to) internal view {
        // Skip check for minting/burning
        if (from != address(0) && to != address(0)) {
            if (!isWhitelisted[to]) revert NotWhitelisted(to);
        }
    }

    // --- ERC20 Standard Functions ---

    function transfer(address to, uint256 value) public returns (bool) {
        _beforeTokenTransfer(msg.sender, to);
        if (balanceOf[msg.sender] < value) revert InsufficientBalance();

        balanceOf[msg.sender] -= value;
        balanceOf[to] += value;
        emit Transfer(msg.sender, to, value);
        return true;
    }

    function approve(address spender, uint256 value) public returns (bool) {
        allowance[msg.sender][spender] = value;
        emit Approval(msg.sender, spender, value);
        return true;
    }

    function transferFrom(address from, address to, uint256 value) public returns (bool) {
        _beforeTokenTransfer(from, to);
        if (balanceOf[from] < value) revert InsufficientBalance();
        if (allowance[from][msg.sender] < value) revert Unauthorized();

        balanceOf[from] -= value;
        balanceOf[to] += value;
        allowance[from][msg.sender] -= value;
        emit Transfer(from, to, value);
        return true;
    }

    function _mint(address to, uint256 value) internal {
        totalSupply += value;
        balanceOf[to] += value;
        emit Transfer(address(0), to, value);
    }
}
