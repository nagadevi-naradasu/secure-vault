// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";
import "@openzeppelin/contracts/utils/cryptography/MessageHashUtils.sol";

contract AuthorizationManager {
    using ECDSA for bytes32;

    address public signer;
    bool private initialized;

    // authHash => consumed
    mapping(bytes32 => bool) public consumed;

    event AuthorizationConsumed(bytes32 indexed authHash);

    modifier onlyOnce() {
        require(!initialized, "Already initialized");
        _;
        initialized = true;
    }

    function initialize(address _signer) external onlyOnce {
        require(_signer != address(0), "Invalid signer");
        signer = _signer;
    }

    function verifyAuthorization(
        address vault,
        address recipient,
        uint256 amount,
        uint256 nonce,
        bytes calldata signature
    ) external returns (bool) {
        bytes32 authHash = keccak256(
            abi.encode(
                vault,
                block.chainid,
                recipient,
                amount,
                nonce
            )
        );

        require(!consumed[authHash], "Authorization already used");

        bytes32 ethSigned = MessageHashUtils.toEthSignedMessageHash(authHash);
        address recovered = ethSigned.recover(signature);

        require(recovered == signer, "Invalid signature");

        // 🔐 EFFECT FIRST
        consumed[authHash] = true;
        emit AuthorizationConsumed(authHash);

        return true;
    }
}
