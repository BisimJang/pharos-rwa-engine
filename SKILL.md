---
name: pharos-rwa-engine
version: 1.0.0
description: A Pharos Agent Center skill that deploys compliance-ready Real-World Assets (RWAs) with built-in Identity Registry hooks.
author: AI Agent Developer
tags:
  - pharos
  - rwa
  - realfi
  - compliance
  - deployment
capabilities:
  - Deploy ERC-20 tokens with compliance hooks to Pharos Network
  - Whitelist investors by interacting with the deployed RWA contract
---

# Pharos RWA Tokenization Engine

This skill allows an AI agent to instantly deploy a compliant Real-World Asset (RWA) smart contract onto the Pharos Network. Unlike standard tokens, this contract enforces KYC/AML by requiring all receivers to be whitelisted before transfers can succeed.

## Capabilities

### 1. Deploy Compliant RWA
Deploys a `PharosRWA` smart contract to the Pharos Testnet.

**Trigger Phrases:**
- "Deploy a real world asset token called [Name] with symbol [Symbol]"
- "Tokenize my real estate fund as [Name]"

**Execution:**
Run the deployment script:
```bash
node scripts/deploy_rwa.js <Name> <Symbol> <InitialSupply>
```

### 2. Whitelist Investor (ZK-KYC Simulation)
Updates the compliance registry on the deployed RWA contract to approve a specific wallet address.

**Trigger Phrases:**
- "Whitelist wallet [Address] for my RWA at [ContractAddress]"
- "Approve investor [Address] for the [Name] token"

**Execution:**
Run the whitelist script:
```bash
node scripts/whitelist_investor.js <ContractAddress> <InvestorAddress>
```

## Requirements
- `PRIVATE_KEY` must be set in `.env` (must have testnet $PHRS)
- Node.js dependencies: `ethers`, `solc`, `dotenv`
