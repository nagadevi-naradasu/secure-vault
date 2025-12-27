import { createPublicClient, createWalletClient, http, defineChain } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import fs from "fs";
import path from "path";

/* -------------------------------------------------------
   Hardhat local chain
------------------------------------------------------- */
const hardhatChain = defineChain({
  id: 31337,
  name: "Hardhat",
  nativeCurrency: {
    name: "Ether",
    symbol: "ETH",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["http://127.0.0.1:8545"],
    },
  },
});

/* -------------------------------------------------------
   Load artifact helper
------------------------------------------------------- */
function loadArtifact(name) {
  const artifactPath = path.resolve(
    "artifacts",
    "contracts",
    `${name}.sol`,
    `${name}.json`
  );
  return JSON.parse(fs.readFileSync(artifactPath, "utf8"));
}

/* -------------------------------------------------------
   Main
------------------------------------------------------- */
async function main() {
  console.log("Deploying contracts...\n");

  // Hardhat default private key (Account #0)
  const PRIVATE_KEY =
    "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";

  const account = privateKeyToAccount(PRIVATE_KEY);

  console.log("Deploying with:", account.address, "\n");

  const publicClient = createPublicClient({
    chain: hardhatChain,
    transport: http(),
  });

  const walletClient = createWalletClient({
    account,
    chain: hardhatChain,
    transport: http(),
  });

  const AuthorizationManager = loadArtifact("AuthorizationManager");
  const SecureVault = loadArtifact("SecureVault");

  /* ---------------------------------------------------
     1️⃣ Deploy AuthorizationManager
  --------------------------------------------------- */
  const authTxHash = await walletClient.deployContract({
    abi: AuthorizationManager.abi,
    bytecode: AuthorizationManager.bytecode,
    args: [],
  });

  const authReceipt = await publicClient.waitForTransactionReceipt({
    hash: authTxHash,
  });

  const authAddress = authReceipt.contractAddress;
  console.log("AuthorizationManager deployed at:", authAddress);

  /* ---------------------------------------------------
     2️⃣ Deploy SecureVault (NO constructor args)
  --------------------------------------------------- */
  const vaultTxHash = await walletClient.deployContract({
    abi: SecureVault.abi,
    bytecode: SecureVault.bytecode,
    args: [],
  });

  const vaultReceipt = await publicClient.waitForTransactionReceipt({
    hash: vaultTxHash,
  });

  const vaultAddress = vaultReceipt.contractAddress;
  console.log("SecureVault deployed at:", vaultAddress);

  /* ---------------------------------------------------
     3️⃣ Initialize SecureVault
  --------------------------------------------------- */
  const initTx = await walletClient.writeContract({
    address: vaultAddress,
    abi: SecureVault.abi,
    functionName: "initialize",
    args: [authAddress],
  });

  await publicClient.waitForTransactionReceipt({ hash: initTx });

  console.log("SecureVault initialized with AuthorizationManager");

  console.log("\n✅ DEPLOYMENT COMPLETE");
}

/* -------------------------------------------------------
   Execute
------------------------------------------------------- */
main().catch((err) => {
  console.error(err);
  process.exit(1);
});
