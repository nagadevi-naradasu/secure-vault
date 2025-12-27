# 🔐 Secure Vault

A Dockerized **Hardhat + Solidity** project that deploys and initializes a secure smart-contract-based vault system on a **local Ethereum (Hardhat) network**.

This project demonstrates:

* Smart contract development with Solidity
* Contract deployment and initialization
* Local blockchain setup using Hardhat
* Full Docker-based environment (no local Node/Hardhat dependency needed)

---

## 📁 Project Structure

```
secure-vault/
├── artifacts/            # Auto-generated build artifacts (ignored in Git)
├── cache/                # Hardhat cache (ignored in Git)
├── contracts/            # Solidity smart contracts
│   ├── AuthorizationManager.sol
│   └── SecureVault.sol
├── docker/               # Docker-related files
│   ├── Dockerfile
│   └── entrypoint.sh
├── scripts/              # Deployment scripts
│   └── deploy.js
├── docker-compose.yml    # Docker Compose configuration
├── hardhat.config.js     # Hardhat configuration
├── package.json          # Node dependencies
├── package-lock.json
├── tsconfig.json
├── .gitignore
└── README.md
```

---

## 🧠 Smart Contracts Overview

### 1️⃣ AuthorizationManager.sol

* Manages authorization logic
* Verifies signatures
* Acts as a trusted authority for the vault

### 2️⃣ SecureVault.sol

* Main vault contract
* Stores and manages secured data/assets
* Initialized with `AuthorizationManager`

---

## ⚙️ Requirements

Only **Docker** is required.

* Docker Desktop (Windows / macOS / Linux)
* Docker Compose (comes with Docker Desktop)

❌ No need to install Node.js, Hardhat, or Solidity locally.

---

## 🚀 How to Run the Project

### 🔹 Step 1: Clone the repository

```bash
git clone <your-repo-url>
cd secure-vault
```

---

### 🔹 Step 2: Build and start the project

```bash
docker compose up --build
```

This will:

* Build the Docker image
* Start a local Hardhat Ethereum node
* Compile smart contracts
* Deploy `AuthorizationManager`
* Deploy `SecureVault`
* Initialize `SecureVault`

---

### 🔹 Step 3: Verify successful deployment

You should see logs similar to:

```
AuthorizationManager deployed at: 0x...
SecureVault deployed at: 0x...
SecureVault initialized with AuthorizationManager
✅ DEPLOYMENT COMPLETE
```

---

## ▶️ Common Commands

### Start (without rebuilding)

```bash
docker compose up
```

### Stop containers

```bash
Ctrl + C
```

### Stop and remove containers

```bash
docker compose down
```

### Rebuild (safe to run multiple times)

```bash
docker compose up --build
```

✔️ Running `--build` multiple times is **safe**
✔️ Uses a **local blockchain only**
✔️ No real ETH involved

---



## Local Validation / Testing
> **Note:** A minimal automated test (`tests/system.spec.js`) is included to demonstrate replay protection by ensuring that a withdrawal authorization cannot be reused.


## 🔐 Security Notes

⚠️ The private keys shown in logs are **Hardhat test accounts**.

* They are publicly known
* Never use them on a real network
* Funds sent to these accounts on mainnet will be lost

---

## 🧪 Local Blockchain Details

* Network: Hardhat (local)
* RPC URL: `http://localhost:8545`
* Chain resets on every restart

---

## 🛠️ Tech Stack

* **Solidity** – Smart contracts
* **Hardhat v3** – Ethereum development environment
* **Viem** – Contract deployment & interaction
* **Docker & Docker Compose** – Environment isolation
* **Node.js 22 (Alpine)** – Runtime

---

## 📌 Git Ignore Notes

The following are intentionally ignored:

```
node_modules/
artifacts/
cache/
```

These are auto-generated and should not be committed.

---

## 📈 Next Possible Improvements

* Add unit tests (Hardhat tests)
* Add frontend (React + Viem/Ethers)
* Add role-based access control
* Deploy to testnet (Sepolia)
* CI/CD with GitHub Actions

---

## 👤 Author

**N. D. S. Naga Devi**


---

## ⭐ Notes

This project is designed as a learning smart contract system with production-style tooling.

If you're reviewing this repo: start with `contracts/` and `scripts/deploy.js`.
