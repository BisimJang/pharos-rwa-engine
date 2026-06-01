import fs from 'fs';
import path from 'path';
import solc from 'solc';
import { ethers } from 'ethers';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function deployRWA() {
  const args = process.argv.slice(2);
  if (args.length < 3) {
    console.error("Usage: node deploy_rwa.js <TokenName> <TokenSymbol> <InitialSupply>");
    process.exit(1);
  }

  const [name, symbol, supply] = args;
  const privateKey = process.env.PRIVATE_KEY;
  const rpcUrl = process.env.PHAROS_TESTNET_RPC || "https://testnet.dplabs-internal.com";

  if (!privateKey) {
    console.error("❌ ERROR: PRIVATE_KEY is missing in .env file.");
    process.exit(1);
  }

  console.log(`\n🔨 Compiling ${name} (${symbol}) RWA Smart Contract...`);

  const contractPath = path.resolve(__dirname, '../contracts/PharosRWA.sol');
  const sourceCode = fs.readFileSync(contractPath, 'utf8');

  // Configure solc
  const input = {
    language: 'Solidity',
    sources: {
      'PharosRWA.sol': { content: sourceCode }
    },
    settings: {
      outputSelection: {
        '*': {
          '*': ['abi', 'evm.bytecode']
        }
      }
    }
  };

  const output = JSON.parse(solc.compile(JSON.stringify(input)));

  if (output.errors) {
    let hasErrors = false;
    output.errors.forEach(err => {
      console.error(err.formattedMessage);
      if (err.severity === 'error') hasErrors = true;
    });
    if (hasErrors) process.exit(1);
  }

  const contract = output.contracts['PharosRWA.sol']['PharosRWA'];
  const abi = contract.abi;
  const bytecode = contract.evm.bytecode.object;

  console.log("✅ Compilation successful!");
  console.log(`🌐 Connecting to Pharos Atlantic Testnet (${rpcUrl})...`);

  // Setup Provider and Wallet
  const staticNet = ethers.Network.from({ chainId: 688689, name: "Pharos Testnet" });
  const provider = new ethers.JsonRpcProvider(rpcUrl, staticNet, { staticNetwork: staticNet });
  const wallet = new ethers.Wallet(privateKey, provider);

  console.log(`💼 Deployer Address: ${wallet.address}`);

  try {
    const factory = new ethers.ContractFactory(abi, bytecode, wallet);
    console.log(`🚀 Deploying transaction...`);
    const deployedContract = await factory.deploy(name, symbol, supply);
    
    await deployedContract.waitForDeployment();
    const address = await deployedContract.getAddress();

    console.log(`\n🎉 SUCCESS! Contract deployed to Pharos Atlantic Testnet.`);
    console.log(`📍 Contract Address: ${address}`);
    console.log(`🔍 View on Explorer: https://testnet.pharosscan.xyz/address/${address}`);
    console.log(`\nNext Steps: Ensure you whitelist investor wallets before they can receive this RWA token.`);
    
  } catch (error) {
    console.error(`\n❌ Deployment Failed:`, error.message);
  }
}

deployRWA();
