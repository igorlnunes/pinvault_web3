// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Script, console2} from "forge-std/Script.sol";
import {DocumentVault} from "../src/DocumentVault.sol";

/**
 * @title DocumentVault Deploy Script
 * @notice Deploys DocumentVault to the configured network.
 *
 * Usage:
 *   # Dry-run (no broadcast, no funds needed):
 *   forge script script/DocumentVault.s.sol -vvvv
 *
 *   # Deploy to Sepolia + verify on Etherscan:
 *   forge script script/DocumentVault.s.sol \
 *     --rpc-url $SEPOLIA_RPC_URL \
 *     --broadcast \
 *     --verify \
 *     --etherscan-api-key $ETHERSCAN_API_KEY \
 *     -vvvv
 *
 *   # Deploy to Polygon Amoy + verify on Polygonscan:
 *   forge script script/DocumentVault.s.sol \
 *     --rpc-url $AMOY_RPC_URL \
 *     --broadcast \
 *     --verify \
 *     --etherscan-api-key $POLYGONSCAN_API_KEY \
 *     -vvvv
 */
contract DocumentVaultScript is Script {
    DocumentVault public vault;

    function run() public returns (DocumentVault) {
        // Load deployer private key from environment (never hardcode!)
        uint256 deployerKey = vm.envUint("PRIVATE_KEY");
        address deployer    = vm.addr(deployerKey);

        console2.log("=== DocumentVault Deploy ===");
        console2.log("Deployer :", deployer);
        console2.log("Chain ID :", block.chainid);
        console2.log("Balance  :", deployer.balance);

        vm.startBroadcast(deployerKey);

        vault = new DocumentVault();

        vm.stopBroadcast();

        console2.log("Contract Address:", address(vault));
        console2.log("MAX_CID_LENGTH  :", vault.MAX_CID_LENGTH());

        return vault;
    }
}
