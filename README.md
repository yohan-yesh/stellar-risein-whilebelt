<div align="center">
  <h1>StellarFlow</h1>
  <p>A sovereign, self-custodial Stellar wallet and dashboard interface.</p>
</div>

## About The Project

StellarFlow is a comprehensive web dashboard for managing your Stellar network assets. It allows users to securely connect their Stellar wallets and interact with the Stellar blockchain in a seamless, user-friendly environment.

### Key Features
- **Wallet Integration**: Connect securely using Freighter, Albedo, or Rabet.
- **Asset Management**: View real-time balances for native XLM and trustline assets (USDC, yXLM, AQUA, etc.).
- **Send & Receive**: Transfer XLM and other tokens to any Stellar address.
- **DEX Swapping**: Swap assets directly on the Stellar Decentralized Exchange (DEX).
- **Transaction History**: View real-time transaction logs fetched directly from the Stellar Horizon network.
- **Activity Analytics**: Gain insights into your portfolio and trading activity.

## Getting Started

Follow these instructions to clone the project and set it up on your local machine for development and testing.

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd stellarflow
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open the app**
   Open your browser and navigate to the local server URL provided in your terminal (typically `http://localhost:5173`).

## Technologies Used
- React
- TypeScript
- Tailwind CSS
- Stellar SDK (`@stellar/stellar-sdk`)
- Lucide React (Icons)
