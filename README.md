# FlowLedger 🚀

[![npm version](https://img.shields.io/npm/v/flowledger-dapp.svg)](https://www.npm.im/flowledger-dapp)
[![npm downloads](https://img.shields.io/npm/dm/flowledger-dapp.svg)](https://www.npm.im/flowledger-dapp)
[![stacks-echo-kit downloads](https://img.shields.io/npm/dm/stacks-echo-kit.svg?label=stacks-echo-kit%20downloads)](https://www.npm.im/stacks-echo-kit)

1.0.1 • Public • Published on NPM

A lightweight dApp to track daily expenses and income, securely storing transaction summaries on-chain via Stacks.

## Features
- 🔗 **Leather Wallet Integration** — Connect your Stacks wallet and submit transactions on-chain
- 📊 **Spending Analytics** — Doughnut chart showing income vs expenses breakdown
- ⚡ **Quick Log** — One-click buttons for common transactions (Coffee, Lunch, Salary, etc.)
- 🔍 **On-Chain Lookup** — Read any transaction stored in the smart contract
- 📜 **Live Contract** — Powered by a Clarity smart contract deployed on Stacks mainnet

## Dependencies
This project uses the following ecosystem packages:

| Package | Description |
| --- | --- |
| `stacks-echo-kit` | Lightweight utility toolkit for Stacks — STX formatting, address validation, tx helpers, API URL building |
| `@earnwithalee/flowledger-sdk` | Internal SDK wrapping the FlowLedger smart contract interactions |

## stacks-echo-kit Integration
FlowLedger uses `stacks-echo-kit` for:
- STX ↔ microSTX conversion (`stxToMicro`, `microToStx`)
- Address validation & formatting (`isValidAddress`, `truncateAddress`)
- API URL building (`buildApiUrl` for Hiro node API)
- Display formatting (`formatStx`, `formatCompact`)

```javascript
const kit = require('stacks-echo-kit');

kit.microToStx(2500000);   // → 2.5
kit.formatStx(2.5);        // → "2.50 STX"
kit.isValidAddress("SP3AMZ74TRAWC92ZB110E38SZB7F1T06EHZ38QMH4"); // → true
kit.buildApiUrl("/extended/v1/tx", "mainnet"); 
// → "https://stacks-node-api.mainnet.stacks.co/extended/v1/tx"
```

## Project Structure
```
flowledger/
│
├── index.html              # Main application UI
├── style.css               # Global and component styles
├── app.js                  # Frontend logic & Wallet integration
│
├── contracts/              # Stacks Smart Contracts (Clarity)
│   └── transactions.clar   # Core logic for ledger entries
│
├── packages/
│   └── flowledger-sdk/     # Internal SDK (uses stacks-echo-kit)
│       ├── index.js
│       ├── utils.js
│       └── package.json
│
├── public/                 # Static assets (Logo, SDK bundle)
│   ├── logo.png
│   └── flowledger-sdk.js   # Browser-ready SDK bundle
│
├── package.json            # Project dependencies
└── README.md               # Documentation
```

## Getting Started
### Installation
```bash
npm install
```

### Development
```bash
npx serve .
```

## Roadmap
- [x] Leather wallet integration
- [x] On-chain transaction submission
- [x] Spending analytics chart
- [x] Quick log buttons
- [x] On-chain transaction lookup
- [x] `stacks-echo-kit` integration
- [ ] Multi-wallet support
- [ ] CSV export functionality
- [x] Dark mode theme
- [ ] Transaction history pagination

Built for the Stacks April Builder Challenge on Talent Protocol.
