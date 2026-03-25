//SPDX -license -identifier: MIT
pragma solidity ^0.8.18;

import {Script} from "forge-std/Script.sol";
import {MockV3Aggregator} from "../test/mocks/MockV3Aggregator.sol";

// 1. Deploy mocks when we are on a local anvil chain
// 2. Keep track of contract address across different chains
// ex - Sepolia ETH / USD price feed address
// ex - Mainnet ETH / USD price feed address

contract HelperConfig is Script {

    // if we are on a local anvil chain, deploy mocks
    //otherwise, get the price feed address from the live network
    
    uint8 constant DECIMALS = 8;
    int256 constant INITIAL_ANSWER = 2000e8;

    struct NetworkConfig {
        address priceFeed; // ETH / USD price feed address
    }

    NetworkConfig public activeNetworkConfig;

    // this variable is used so that we can use this in the deploy script instead of hardcoding the address

    constructor() {
        if (block.chainid == 11155111) {
            // every chain has a unique chain id
            activeNetworkConfig = getSepoliaEthConfig();
        } else {
            activeNetworkConfig = getorCreateAnvilEthConfig();
        }
    }

    function getSepoliaEthConfig() public pure returns(NetworkConfig memory) {
           NetworkConfig memory SepoliaConfig =  NetworkConfig({
            priceFeed: 0x694AA1769357215DE4FAC081bf1f309aDC325306
            }) ;
           return SepoliaConfig ;
    }
    
    // similary we can use it for other chains too like eth main config and others

    function getorCreateAnvilEthConfig()  public returns(NetworkConfig memory){
        //price feed address 

        //deploy the mocks --> dummy contract 
        // return the mock addresses 
       if (activeNetworkConfig.priceFeed != address(0)) {
        return activeNetworkConfig;
    }
        vm.startBroadcast();
        MockV3Aggregator MockPricefeed = new MockV3Aggregator(
            DECIMALS,
            INITIAL_ANSWER
        );
        vm.stopBroadcast() ;
        NetworkConfig memory AnvilConfig =  NetworkConfig({
           priceFeed: address(MockPricefeed)
        });

        return AnvilConfig ;

    }

}