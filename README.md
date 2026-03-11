# Daokraft Check-In Smart Contract

A daily check-in smart contract deployed on **opBNB** (Chain ID: 204), built with Solidity and Hardhat.

## Overview

DaokraftCheckIn is a lightweight on-chain check-in contract that allows users to record one check-in per day. It tracks per-user and global check-in counts, designed for generating on-chain activity metrics such as Unique Active Wallets (UAW) and transaction counts.

## Tech Stack

- Solidity 0.8.24
- Hardhat (TypeScript)
- OpenZeppelin Contracts v5 (Ownable)
- Network: opBNB Mainnet (Chain ID: 204)

## Contract

**Address**: [`0xd2042ed6021d3c29D8605eB477b45dFCB0A2Caf6`](https://opbnb.bscscan.com/address/0xd2042ed6021d3c29D8605eB477b45dFCB0A2Caf6)

### Functions

| Function | Type | Description |
|----------|------|-------------|
| `checkIn()` | write | Record a daily check-in (limited to once per day per address) |
| `hasCheckedInToday(address)` | view | Check if a user has already checked in today |
| `hasCheckedIn(address, uint256)` | view | Check if a user checked in on a specific day |
| `userCheckInCount(address)` | view | Get the total number of check-ins for a user |
| `totalCheckIns()` | view | Get the global total number of check-ins |

### Events

| Event | Parameters | Description |
|-------|------------|-------------|
| `CheckedIn` | `address indexed user, uint256 indexed day` | Emitted on every successful check-in |

## Getting Started

### Prerequisites

- Node.js >= 18
- npm

### Installation

```bash
npm install
```

### Configuration

Create a `.env` file in the root directory:

```
DEPLOYER_PRIVATE_KEY=0x_your_private_key
BSCSCAN_API_KEY=your_bscscan_api_key
CONTRACT_ADDRESS=deployed_contract_address
```

### Commands

```bash
npm run compile              # Compile contracts
npm test                     # Run tests
npm run deploy:testnet       # Deploy to opBNB testnet
npm run deploy:mainnet       # Deploy to opBNB mainnet
npm run verify:mainnet       # Verify contract on opBNBscan
npm run checkin              # Execute a check-in transaction
```

## How It Works

```
User Address → checkIn() → Daily limit check (block.timestamp / 1 days)
                              → Record check-in
                              → Increment user & global counters
                              → Emit CheckedIn event
```

- Each address can only check in **once per day** (based on `block.timestamp / 1 days`)
- Check-in records are stored as a mapping of `address → day → bool`
- The contract is non-upgradeable for simplicity (redeployment on opBNB is inexpensive)

## Security

- Built on OpenZeppelin's audited `Ownable` contract
- No external dependencies beyond OpenZeppelin
- Simple, minimal attack surface with no token transfers or value handling

## License

MIT
