# Trendora IDO Frontend

This repository hosts the frontend application for the Trendora Initial DEX Offering (IDO) platform. It allows users to learn about the Trendora project, view token sale details, connect their cryptocurrency wallets, and participate in the TRND token purchase on the Ethereum Sepolia testnet.

## Overview

Trendora is pioneering the future of fashion through blockchain innovation and decentralized ownership. This application serves as a user-friendly interface for interacting with the Trendora IDO smart contracts, enabling early participation in the TRND token ecosystem.

## Features

*   **Hero Section:** A prominent introductory section highlighting Trendora's vision: "Fashion Meets Blockchain" and encouraging users to purchase TRND tokens.
*   **Company Overview:** Provides detailed information about Trendora's vision, mission, products & services (NFT fashion collections, virtual try-on, sustainable marketplace, blockchain-verified authenticity), unique value proposition, and target audience.
*   **Token Sale Dashboard:** Displays real-time (mock) information about the TRND token sale, including:
    *   Countdown timer to the IDO end date.
    *   Progress bar showing tokens sold against total supply.
    *   Funds raised against the target in ETH.
    *   Current TRND token price in ETH.
    *   Key token details (Symbol: TRND, Total Supply: 1 Billion, Network: Ethereum Sepolia, Standard: ERC-20).
    *   Sale timeline (Start Date, End Date, Vesting, Min Purchase).
    *   Participation statistics (Participants, Avg Purchase, Max Purchase, Whitelist status).
*   **Token Purchase Module:** Allows users to purchase TRND tokens directly with ETH. Key functionalities include:
    *   Input for ETH amount to spend.
    *   "MAX" button to use available ETH (leaving some for gas).
    *   Quick select buttons for preset ETH amounts.
    *   Real-time calculation of TRND tokens received and USD value.
    *   Integration with MetaMask for initiating and confirming transactions.
    *   Transaction feedback display (pending, success, error).
*   **Wallet Integration:** Seamless connection with MetaMask wallet to:
    *   Display connected wallet address and ETH balance.
    *   Check if the user is on the correct network (Ethereum Sepolia).
    *   Prompt users to connect their wallet or switch to the Sepolia testnet if needed.
    *   Handles `accountsChanged` and `chainChanged` events for dynamic updates.

## Technical Details

This project is a Next.js application built with TypeScript and utilizes `ethers.js` for interacting with Ethereum smart contracts. The UI components are built using Radix UI and styled with Tailwind CSS.

### Smart Contracts

The application interacts with two primary smart contracts:

*   `TrendoraIDO.sol`: The core contract for managing the Initial DEX Offering, handling token purchases, and fund withdrawals.
*   `TrendoraToken.sol` (BCToken): An ERC-20 compliant token contract representing the TRND token.

Both contracts are deployed on the Ethereum Sepolia testnet.

### Frontend Structure

*   `app/`: Contains Next.js page components.
*   `components/`: Reusable React components for various sections of the UI.
*   `components/ui/`: UI components built with Radix UI and Tailwind CSS.
*   `contracts/`: Solidity smart contract definitions.
*   `hooks/`: Custom React hooks, notably `use-wallet.ts` for MetaMask integration.
*   `lib/`: Utility functions and contract interaction logic (`contract.ts`).

## Getting Started (Local Development)

To run this project locally, follow these steps:

1.  **Clone the repository:**

    ```bash
    git clone <repository_url>
    cd v0-trendora-ido-frontendd-main
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Set up Environment Variables:**

    Create a `.env` file in the root directory and add your deployed contract addresses and Infura RPC URL. Ensure you use `NEXT_PUBLIC_` prefix for client-side accessible variables.

    ```env
    INFURA_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID
    OWNER_ADDRESS=0xED9Ec3c98B82Fc8d250b655297A4FeD82b8e2FB5 # Replace with your owner address
    TOKEN_ADDRESS=0x54E39e49F62A7b9c308b2267568Ce4f7a1834625 # Replace with your deployed TrendoraToken address
    IDO_ADDRESS=0x398758D494A110fA7cF595A88Aa8847c76600811 # Replace with your deployed TrendoraIDO address
    ```

4.  **Run the development server:**

    ```bash
    npm run dev
    ```

    The application will typically be accessible at `http://localhost:3000`.

## Deployment

This project is designed to be automatically synced with your [v0.app](https://v0.app) deployments and deployed on Vercel.

Your project is live at: **[https://vercel.com/heychioma-8899s-projects/v0-trendora-ido-frontend](https://vercel.com/heychioma-8899s-projects/v0-trendora-ido-frontend)**

To continue building your app on v0.app: **[https://v0.app/chat/projects/juPOE9cuHUs](https://v0.app/chat/projects/juPOE9cuHUs)**

## Environment Variables

The following environment variables are used in this project:

*   `NEXT_PUBLIC_INFURA_RPC_URL`: Your Infura project endpoint for connecting to the Ethereum Sepolia network.
*   `NEXT_PUBLIC_OWNER_ADDRESS`: The blockchain address of the contract owner.
*   `NEXT_PUBLIC_TOKEN_ADDRESS`: The deployed address of the `TrendoraToken.sol` (TRND) contract.
*   `NEXT_PUBLIC_IDO_ADDRESS`: The deployed address of the `TrendoraIDO.sol` contract.