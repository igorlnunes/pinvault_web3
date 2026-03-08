// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Test} from "forge-std/Test.sol";
import {DocumentVault} from "../src/DocumentVault.sol";

/**
 * @title DocumentVault Test Suite
 * @notice Comprehensive unit and fuzz tests for DocumentVault contract.
 */
contract DocumentVaultTest is Test {
    // -------------------------------------------------------------------------
    // Setup
    // -------------------------------------------------------------------------

    DocumentVault public vault;

    address internal alice = makeAddr("alice");
    address internal bob   = makeAddr("bob");

    string internal constant VALID_CID =
        "bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi";

    function setUp() public {
        vault = new DocumentVault();
    }

    // -------------------------------------------------------------------------
    // Unit Tests — Happy Path
    // -------------------------------------------------------------------------

    /// @notice Storing a valid CID emits DocumentStored with correct fields.
    function test_StoreDocument_EmitsEvent() public {
        vm.prank(alice);
        vm.expectEmit(true, false, false, true, address(vault));
        emit DocumentVault.DocumentStored(alice, VALID_CID, block.timestamp);
        vault.storeDocument(VALID_CID);
    }

    /// @notice Document counter increments correctly for sequential stores.
    function test_StoreDocument_IncrementsCounter() public {
        assertEq(vault.getDocumentCount(alice), 0);

        vm.startPrank(alice);
        vault.storeDocument(VALID_CID);
        assertEq(vault.getDocumentCount(alice), 1);

        vault.storeDocument("bafybeif2pall7dybz7vecqka3zo24irdwabwdi4wc55mdklpme27easnbe");
        assertEq(vault.getDocumentCount(alice), 2);
        vm.stopPrank();
    }

    /// @notice Counters are independent per address.
    function test_StoreDocument_CountersAreIndependent() public {
        vm.prank(alice);
        vault.storeDocument(VALID_CID);

        assertEq(vault.getDocumentCount(alice), 1);
        assertEq(vault.getDocumentCount(bob), 0);
    }

    /// @notice Exactly MAX_CID_LENGTH bytes is a valid CID.
    function test_StoreDocument_MaxLengthCid_Succeeds() public {
        // Build a 128-character string (all 'a')
        string memory maxCid = new string(128);
        bytes memory cidBytes = bytes(maxCid);
        for (uint256 i; i < 128; ++i) {
            cidBytes[i] = "a";
        }
        vm.prank(alice);
        vault.storeDocument(string(cidBytes));
        assertEq(vault.getDocumentCount(alice), 1);
    }

    // -------------------------------------------------------------------------
    // Unit Tests — Reverts
    // -------------------------------------------------------------------------

    /// @notice Empty CID must revert with EmptyCid custom error.
    function test_StoreDocument_EmptyCid_Reverts() public {
        vm.prank(alice);
        vm.expectRevert(DocumentVault.EmptyCid.selector);
        vault.storeDocument("");
    }

    /// @notice CID longer than 128 bytes must revert with CidTooLong.
    function test_StoreDocument_CidTooLong_Reverts() public {
        // Build a 129-character string
        string memory longCid = new string(129);
        bytes memory cidBytes = bytes(longCid);
        for (uint256 i; i < 129; ++i) {
            cidBytes[i] = "b";
        }

        vm.prank(alice);
        vm.expectRevert(
            abi.encodeWithSelector(DocumentVault.CidTooLong.selector, 129)
        );
        vault.storeDocument(string(cidBytes));
    }

    // -------------------------------------------------------------------------
    // Fuzz Tests
    // -------------------------------------------------------------------------

    /**
     * @notice Fuzz: any valid-length (1–128) CID must succeed and increment.
     * @param cidInput Raw bytes provided by the fuzzer.
     */
    function testFuzz_StoreDocument_ValidCid(bytes calldata cidInput) public {
        vm.assume(cidInput.length > 0 && cidInput.length <= 128);
        string memory cid = string(cidInput);

        uint256 before = vault.getDocumentCount(alice);
        vm.prank(alice);
        vault.storeDocument(cid);
        assertEq(vault.getDocumentCount(alice), before + 1);
    }

    /**
     * @notice Fuzz: any CID exceeding 128 bytes must revert.
     * @dev    We build the over-length input deterministically by appending
     *         fuzzed bytes to a 129-byte base, so vm.assume is never needed.
     * @param cidInput Raw bytes provided by the fuzzer (can be empty or any length).
     */
    function testFuzz_StoreDocument_OverLengthCid_Reverts(bytes calldata cidInput) public {
        // Build a string guaranteed to be > 128 bytes by using a fixed 129-byte base.
        bytes memory base = new bytes(129);
        for (uint256 i; i < 129; ++i) {
            base[i] = 0x61; // 'a'
        }
        bytes memory overLengthCid = bytes.concat(base, cidInput);
        uint256 cidLen = overLengthCid.length; // always >= 129

        vm.prank(alice);
        vm.expectRevert(
            abi.encodeWithSelector(DocumentVault.CidTooLong.selector, cidLen)
        );
        vault.storeDocument(string(overLengthCid));
    }


    // -------------------------------------------------------------------------
    // Gas Snapshot Helper
    // -------------------------------------------------------------------------

    /// @notice Not a real test — used for gas analysis via `forge snapshot`.
    function test_Gas_StoreDocument() public {
        vm.prank(alice);
        vault.storeDocument(VALID_CID);
    }
}
