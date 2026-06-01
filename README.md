# Pharos RWA Tokenization Engine

> **An AI Agent skill for instantly deploying compliance-ready Real-World Assets (RWAs) on the Pharos Network.**

Built specifically for the Pharos Agent Center Skill Builder Campaign, this skill allows an AI agent to deploy an institutional-grade smart contract via natural language. Instead of a standard ERC-20 token, it deploys a token with built-in Identity Registry hooks to enforce KYC/AML compliance — perfectly aligning with Pharos's RealFi mission.

---

## 🚀 Features
1. **Dynamic Compilation:** The agent compiles the Solidity contract on the fly using `solc`, allowing for custom token names and symbols.
2. **Compliant by Design:** The deployed contract overrides standard transfer functions. Tokens can only be transferred to wallets that have been explicitly "whitelisted" by the owner.
3. **ZK-KYC Simulation:** The agent can interact with the deployed contract to whitelist new investors, simulating a compliance approval flow.

---

## 🛠️ Installation & Setup

1. **Install via npx (for Claude Code, OpenClaw, Codex):**
   ```bash
   npx skills add https://github.com/[YOUR_USERNAME]/pharos-rwa-engine ~/.claude/skills/
   ```

2. **Install Dependencies:**
   Navigate to the skill folder and install the required Node.js packages:
   ```bash
   cd ~/.claude/skills/pharos-rwa-engine
   npm install
   ```

3. **Configure Environment:**
   Create a `.env` file in the skill's root directory and add your funded Pharos deployment wallet:
   ```env
   PRIVATE_KEY=your_meta_mask_private_key_here
   PHAROS_TESTNET_RPC=https://api.zan.top/node/v1/pharos/testnet/public...
   ```

---

## 🌐 RPC Authentication (ZAN Node)

The public Pharos testnet RPC requires an API key for programmatic access (deployments). We highly recommend using **ZAN** for a stable connection.

Please refer to the official Pharos documentation for a quick guide on setting up your free ZAN RPC endpoint:
👉 [Pharos Docs: ZAN RPC Setup](https://docs.pharos.xyz/tooling-and-infrastructure/rpc/zan)

Once you have your HTTPS URL, paste it into your `.env` file as `PHAROS_TESTNET_RPC`.

---

## 🤖 Usage Examples

Once installed, simply ask your AI agent in natural language:

**Deploying an RWA:**
> *"Tokenize my real estate fund as Pharos Real Estate with symbol PRE and a supply of 1000000."*
*(The agent will compile the contract locally and deploy it to the Pharos Testnet, returning the contract address).*

**Whitelisting an Investor:**
> *"Whitelist investor wallet 0x1234abcd... for my RWA contract at 0x9876dcba..."*
*(The agent will send a transaction to the contract to update the identity registry).*

---

## 📄 License
MIT
