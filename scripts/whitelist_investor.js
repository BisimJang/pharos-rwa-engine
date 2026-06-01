import fs from 'fs';
import path from 'path';
import { ethers } from 'ethers';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function whitelistInvestor() {
  const args = process.argv.slice(2);
  if (args.length < 2) {
    console.error("Usage: node whitelist_investor.js <ContractAddress> <InvestorAddress>");
    process.exit(1);
  }

  const [contractAddress, investorAddress] = args;
  const privateKey = process.env.PRIVATE_KEY;
  const rpcUrl = process.env.PHAROS_TESTNET_RPC || "https://testnet.dplabs-internal.com";

  if (!privateKey) {
    console.error("❌ ERROR: PRIVATE_KEY is missing in .env file.");
    process.exit(1);
  }

  // We only need the ABI for the setWhitelistStatus function
  const abi = [
    "function setWhitelistStatus(address account, bool status) external",
    "function isWhitelisted(address account) external view returns (bool)"
  ];

  console.log(`🌐 Connecting to Pharos Atlantic Testnet...`);
  const staticNet = ethers.Network.from({ chainId: 688689, name: "Pharos Testnet" });
  const provider = new ethers.JsonRpcProvider(rpcUrl, staticNet, { staticNetwork: staticNet });
  const wallet = new ethers.Wallet(privateKey, provider);

  const rwaContract = new ethers.Contract(contractAddress, abi, wallet);

  console.log(`🔐 Checking KYC/AML status for ${investorAddress}...`);
  
  try {
    const alreadyWhitelisted = await rwaContract.isWhitelisted(investorAddress);
    if (alreadyWhitelisted) {
      console.log(`✅ Address ${investorAddress} is already whitelisted and compliant.`);
      return;
    }

    console.log(`📝 Simulating ZK-KYC verification and updating registry...`);
    const tx = await rwaContract.setWhitelistStatus(investorAddress, true);
    console.log(`⏳ Waiting for confirmation (Tx: ${tx.hash})...`);
    
    await tx.wait();
    
    console.log(`🎉 SUCCESS: Investor ${investorAddress} is now compliant and whitelisted.`);
  } catch (error) {
    console.error(`\n❌ Whitelisting Failed:`, error.message);
  }
}

whitelistInvestor();
