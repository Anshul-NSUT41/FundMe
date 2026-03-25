# FundMe Frontend

This is a modern Next.js DApp built with TypeScript, Tailwind CSS, Wagmi, and Viem, designed to interact with the immutable `FundMe.sol` smart contract.

## Prerequisites
- Node.js (v18+)
- Foundry (for local blockchain & contract deployment)
- MetaMask or another web3 wallet

## 1. Local Blockchain Setup
Before running the frontend, ensure the contract is deployed.

1. Start a local Anvil node from the root `Foundry-FundMe-main` directory:
   ```bash
   anvil
   ```
2. In a new terminal, deploy the smart contract to Anvil:
   ```bash
   forge script script/DeployFundMe.s.sol --rpc-url http://127.0.0.1:8545 --broadcast --private-key <ANVIL_PRIVATE_KEY>
   ```
   *(Use one of the default private keys Anvil generates on startup)*
3. Copy the deployed contract address from the terminal output.

## 2. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```
3. Update the `.env.local` file with the address of the deployed contract:
   ```env
   NEXT_PUBLIC_FUNDME_ADDRESS=0xYourDeployedContractAddress
   ```

## 3. Running the App

1. Start the development server:
   ```bash
   npm run dev
   ```
2. Open [http://localhost:3000](http://localhost:3000) in your browser.
3. Configure your MetaMask to connect to `Localhost 8545` (Chain ID: 31337).
4. Import an Anvil test account into MetaMask using one of the generated private keys.
5. Connect your wallet, view the immutable state, fund the contract, and withdraw funds (if you deployed it with the same imported account).

## Architecture Details
- **No Contract Modifications**: This frontend successfully integrates with `FundMe.sol` as-is.
- **Reactivity Strategy**: Since the contract lacks `events` (like `Funded`), we achieve live UI updates via Wagmi's querying strategies (`refetch`) integrated natively into the React lifecycle during transaction success states.
- **State Handling**: Transaction pending, success, and error states are robustly handled by `useWaitForTransactionReceipt`.
