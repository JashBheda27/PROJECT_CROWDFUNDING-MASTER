# 🚀 Web3 Crowdfunding Platform

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Solidity](https://img.shields.io/badge/Solidity-0.8.x-black)
![React](https://img.shields.io/badge/React-18-blue)
![Hardhat](https://img.shields.io/badge/Hardhat-Ethereum-yellow)
![Status](https://img.shields.io/badge/Project-Active-green)

A **Decentralized Crowdfunding Platform (DApp)** built with **React, Solidity, Hardhat, and Thirdweb** that enables users to create fundraising campaigns and donate cryptocurrency securely through blockchain technology.

This project demonstrates how **smart contracts can eliminate intermediaries and enable transparent crowdfunding systems**.

---

# 🌐 Live Demo

*(Add deployed link here if hosted)*

Example:

```
https://your-project-link.vercel.app
```

---

# 📌 Features

### 🪙 Campaign Creation

* Create decentralized fundraising campaigns
* Set funding goals and deadlines
* Upload campaign images and descriptions

### 💰 Donation System

* Donate ETH directly through MetaMask
* View donation history
* Track funding progress in real time

### 🔐 Blockchain Transparency

* All transactions stored on Ethereum blockchain
* Immutable and transparent records
* No centralized authority

### 👛 Wallet Integration

* MetaMask wallet connection
* Display wallet address
* Show wallet balance in ETH and USD

### 🌍 Network Support

* Hardhat Local Network
* Sepolia Ethereum Testnet

---

# 🛠 Tech Stack

## Frontend

* React.js
* Vite
* Tailwind CSS
* Thirdweb SDK

## Blockchain

* Solidity
* Hardhat
* Ethereum

## Web3 Integration

* MetaMask
* Viem / Ethers
* Thirdweb

## Infrastructure

* IPFS (optional storage)
* Alchemy RPC Provider

---

# 🏗 System Architecture

```
User (MetaMask Wallet)
        │
        ▼
React Frontend (Vite + Tailwind)
        │
        ▼
Thirdweb / Ethers / Viem
        │
        ▼
Smart Contract (Solidity)
        │
        ▼
Ethereum Blockchain (Sepolia / Local Hardhat)
```

---

# 📁 Project Structure

```
PROJECT_CROWDFUNDING-MASTER
│
├── client/                  # Frontend React Application
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── utils/
│   └── assets/
│
├── web3/                    # Smart Contracts
│   ├── contracts/
│   │   └── CrowdFunding.sol
│   ├── scripts/
│   └── hardhat.config.js
│
├── public/
├── package.json
└── README.md
```

---

# 📜 Smart Contract Overview

The smart contract manages the crowdfunding logic including:

* Campaign creation
* Donation handling
* Tracking donors
* Withdrawal by campaign owner

### Main Functions

```
createCampaign()
donateToCampaign()
getDonators()
withdrawFunds()
refund()
```

All transactions are executed directly on the blockchain ensuring **security and transparency**.

---

# ⚙️ Installation

## Installation & Setup

### Prerequisites

- [Node.js](https://nodejs.org/)
- npm
- MetaMask wallet

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd project_crowdfunding-master
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### 3. Configure Frontend Environment Variables

Create a `.env` file inside the `client` directory:

```env
VITE_THIRDWEB_CLIENT_ID=your_thirdweb_client_id
VITE_LOCAL_CONTRACT=your_local_contract_address
VITE_SEPOLIA_CONTRACT=your_sepolia_contract_address
```

### 4. Install Smart Contract Dependencies

```bash
cd ../web3
npm install
```

### 5. Configure Smart Contract Environment Variables

Create a `.env` file inside the `web3` directory:

```env
PRIVATE_KEY=your_wallet_private_key
THIRDWEB_SECRET_KEY=your_thirdweb_secret_key
```

**Important:** Never share or commit your private keys or secret API keys. Ensure `.env` files are excluded from Git.

### 6. Run the Local Blockchain (Optional)

To use the local Hardhat network, open a terminal inside the `web3` directory:

```bash
npx hardhat node
```

This starts a local blockchain at:

```text
http://127.0.0.1:8545
```

### 7. Deploy Smart Contracts

To deploy contracts to the local Hardhat network or Sepolia, use the deployment scripts configured in the project.

### 8. Start the Frontend

Open a new terminal:

```bash
cd client
npm run dev
```

The frontend will be available at the URL displayed by Vite, usually:

```text
http://localhost:5173
```

### Blockchain Networks

The project supports:

- **Local Hardhat Network** – for local development and testing.
- **Sepolia Testnet** – for testing blockchain transactions.

---

# 📸 Screenshots

### Home Page

<img width="982" height="479" alt="image" src="https://github.com/user-attachments/assets/7cdf9ba5-c1b7-4880-aca5-05130439543a" />

###  Create Campaign Page

<img width="961" height="615" alt="image" src="https://github.com/user-attachments/assets/1d19f6c7-0cd6-4b81-9dbf-228542fb5d05" />

### Statistic Page

<img width="957" height="749" alt="image" src="https://github.com/user-attachments/assets/aae1196f-97d1-4359-a742-34cdaeecc622" />

### Campaign Finanace/Withdraw/Refund Page

<img width="972" height="618" alt="image" src="https://github.com/user-attachments/assets/a66a1c19-ecf8-4dba-8b6d-e57c5f8ff4aa" />

### Profile Page

<img width="951" height="631" alt="image" src="https://github.com/user-attachments/assets/ef4bb8c8-4a37-413e-8a49-d65b12ab029a" />

### Campaign Details Page(Closed/Successfull)

<img width="986" height="533" alt="image" src="https://github.com/user-attachments/assets/dcab2726-8347-49f3-bbcb-d3c1dff5a582" />

### Transaction History (Withdraw/Refund)

<img width="1015" height="563" alt="image" src="https://github.com/user-attachments/assets/5ddd0ab6-92ec-45be-a0a5-364d51f7e5b1" />



---

# 🔒 Security Features

* Smart contract controlled funds
* Immutable blockchain records
* Transparent donation tracking
* Wallet authentication

---

# 🚧 Future Improvements

* DAO governance
* Multi-chain support (Polygon / Base)
* NFT rewards for donors
* AI campaign recommendation system

---

# 🤝 Contributing

Contributions are welcome.

```
Fork the repository
Create a feature branch
Commit your changes
Open a Pull Request
```

---

# 📜 License

This project is licensed under the **MIT License**.

---

# 👨‍💻 Author

**Jash Bheda**

GitHub
https://github.com/JashBheda27
