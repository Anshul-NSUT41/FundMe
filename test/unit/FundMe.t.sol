// SPDX-License-Identifier: MIT
pragma solidity ^0.8.18;

import {Test, console} from "forge-std/Test.sol";
import {FundMe} from "../../src/FundMe.sol";
import {DeployFundMe} from "../../script/DeployFundMe.s.sol";

contract FundMeTest is Test {
              
    FundMe fundMe;
    uint256 constant starting_balance = 10 ether;
    address USER = makeAddr("user"); // creates a fake address
    uint256 constant GAS_PRICE = 1 ;

  
    function setUp() public {
        DeployFundMe deployer = new DeployFundMe();
        fundMe = deployer.run(); 
        vm.deal(USER, starting_balance); // give USER 10 ether     
    }

   modifier funded() {
    vm.prank(USER); // next tx will be sent from USER address
    fundMe.fund{value: SEND_VAL}();
    _;
   }  

    uint256 public constant SEND_VAL = 0.1 ether;

    // test function should start with test

    function testMinimumDollaris5() public {

        // we can check a public variable directly from the FundMe contract

        assertEq(fundMe.MINIMUM_USD(), 5e18);
    }

    function testcheckOwner() public {

        // assertEq(fundMe.i_owner() , msg.sender) ;
        // instead of msg.sender() we can also use address(this) when not inheriting from deploy 

        assertEq(fundMe.getOwner(), msg.sender);
    }

    function testVersion() public{

      // this is a unit test

      assertEq(fundMe.getVersion() , 4) ;
      // this is doing operation a contract that does not exist on chain
    }

 /* 
Types of testing
 Unit        → function
Integration → contracts together
Forked      → real chain, fake money
Staging     → real chain, fake users
Prod        → real chain, real money
  */

/* what can we do to work with addresses outside our system
  1. Foundry Forking
  use a address of smthng like alchemy to fork from mainnet */
  
 function testFundFailWithoutEnoughETH() public {
    vm.expectRevert(); 
    fundMe.fund{value: .0004 ether}(); 
  }

 function testFundUpdatesFundedDataStructure() public funded {

    uint256 amountFunded = fundMe.getAddressToAmountFunded(USER);
    assertEq(amountFunded, SEND_VAL); 
  }

  function testAddFundersToArrayOfFunders() public funded {

    address funder = fundMe.getFunder(0);
    assertEq(funder, USER);
    }
  
  function testOnlyOwnerCanWithdraw() public funded {
    vm.prank(USER);
    vm.expectRevert();
    fundMe.withdraw();
  }
  
  function testWithdrawASingleFunder() public funded {
    // arrange
    uint256 OwnerStartingBalance = fundMe.getOwner().balance;
    uint256 ContractStartingbalance = address(fundMe).balance ;
    // act 
    vm.prank(fundMe.getOwner());
    fundMe.withdraw();
    // assert
    uint256 OwnerFinalBalance = fundMe.getOwner().balance;
    uint256 ContractFinalbalance = address(fundMe).balance ;
    
    assertEq(ContractStartingbalance + OwnerStartingBalance, OwnerFinalBalance) ;
    assertEq(ContractFinalbalance , 0) ;


  }

  function testWithdrawFromMultipleFunders() public funded {
    // arrange

    uint160 numberOfFunders = 10 ;
    uint160 startingFunderIndex = 1;

    for(  uint160 i = startingFunderIndex ; i <  numberOfFunders ; i++){
      // hoax is a combination of prank and deal
      hoax(  address (i) , starting_balance ) ; 
      fundMe.fund{ value : SEND_VAL}() ;
    } 

    uint256 contractStartingBalance = address(fundMe).balance ;
    uint256 ownerStartingBalance = fundMe.getOwner().balance ;

    //act

    vm.startPrank(fundMe.getOwner());
    fundMe.withdraw();
    vm.stopPrank();
  
    // assert


     uint256 contractEndingBalance = address(fundMe).balance ;
    uint256 ownerEndingBalance = fundMe.getOwner().balance ;
    assertEq(address(fundMe).balance , 0) ;
    assertEq(contractStartingBalance + ownerStartingBalance , ownerEndingBalance  ) ;

  }
  
  
  }