// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/**
 * @title DocumentVault
 * @author Web3 Document Vault
 * @notice Registers IPFS document CIDs immutably on-chain, linking each
 *         document to the wallet address that submitted it.
 * @dev Uses events for primary storage to minimise gas costs.
 *      On-chain counter per owner is kept for convenience (minimal overhead).
 */
contract DocumentVault {
    // -------------------------------------------------------------------------
    // Custom Errors (more gas-efficient than revert strings)
    // -------------------------------------------------------------------------

    /// @notice Reverts when an empty CID string is provided.
    error EmptyCid();

    /// @notice Reverts when the CID string exceeds the maximum allowed length.
    /// @param length The actual byte-length of the provided CID.
    error CidTooLong(uint256 length);

    // -------------------------------------------------------------------------
    // Constants
    // -------------------------------------------------------------------------

    /// @dev Maximum CID byte length. IPFS CIDv1 (base32) is ~59 chars; 128 is generous.
    uint256 public constant MAX_CID_LENGTH = 128;

    // -------------------------------------------------------------------------
    // State
    // -------------------------------------------------------------------------

    /// @notice Number of documents stored per owner address.
    mapping(address => uint256) public documentCount;

    // -------------------------------------------------------------------------
    // Events
    // -------------------------------------------------------------------------

    /**
     * @notice Emitted every time a document is stored.
     * @param owner     The wallet address that stored the document.
     * @param ipfsCid   The IPFS Content Identifier of the document.
     * @param timestamp Block timestamp of the storage operation.
     */
    event DocumentStored(
        address indexed owner,
        string ipfsCid,
        uint256 timestamp
    );

    // -------------------------------------------------------------------------
    // External Functions
    // -------------------------------------------------------------------------

    /**
     * @notice Stores a document CID on-chain by emitting an event.
     * @dev Validates CID length, updates counter, emits {DocumentStored}.
     *      Using `calldata` instead of `memory` saves ~700 gas per call.
     * @param _ipfsCid The IPFS Content Identifier of the document to store.
     */
    function storeDocument(string calldata _ipfsCid) external {
        uint256 cidLength = bytes(_ipfsCid).length;

        if (cidLength == 0) revert EmptyCid();
        if (cidLength > MAX_CID_LENGTH) revert CidTooLong(cidLength);

        // Increment counter (unchecked: realistic overflow impossible in our lifetime)
        unchecked {
            documentCount[msg.sender]++;
        }

        emit DocumentStored(msg.sender, _ipfsCid, block.timestamp);
    }

    // -------------------------------------------------------------------------
    // View Functions
    // -------------------------------------------------------------------------

    /**
     * @notice Returns the number of documents stored by a given owner.
     * @param _owner The wallet address to query.
     * @return count The number of documents stored by `_owner`.
     */
    function getDocumentCount(address _owner) external view returns (uint256 count) {
        count = documentCount[_owner];
    }
}
