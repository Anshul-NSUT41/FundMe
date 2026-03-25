// SPDX-License-Identifier: MIT
pragma solidity ^0.8.18;
import {Script} from "forge-std/Script.sol";
import {FundMe} from "../src/FundMe.sol";
import {HelperConfig} from "./HelperConfig.s.sol";

contract DeployFundMe is Script{
    function run() external returns (FundMe){
        HelperConfig helperConfig = new HelperConfig();
        (address priceFeed) = helperConfig.activeNetworkConfig();      
        vm.startBroadcast();
     //   FundMe fundMe = new FundMe();
     FundMe fundMe = new FundMe(priceFeed);
     // we can create a mock price feed contract and use its address here
        vm.stopBroadcast();
        return fundMe;
    }
}
