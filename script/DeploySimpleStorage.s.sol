
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

// Deploys the SimpleStorage contract using Foundry
// Run with: forge script script/DeploySimpleStorage.s.sol:DeploySimpleStorage --rpc-url http://localhost:8545 --account defaultKey --sender 0x7FA9385bE102ac3EAc297483Dd623D62bE1496 --broadcast -vvvv


import {SimpleStorage} from "../src/SimpleStorage.sol";
import {Script} from "forge-std/Script.sol";

// Deployment script (not part of app logic)
contract DeploySimpleStorage is Script {
    function run() external returns (SimpleStorage) {
        // Start sending transactions
        vm.startBroadcast();

        SimpleStorage simpleStorage = new SimpleStorage();

        // Stop sending transactions
        vm.stopBroadcast();
        return simpleStorage;
    }
}
