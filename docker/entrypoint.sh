#!/bin/sh
set -e

echo "Starting local Hardhat node..."
npx hardhat node --hostname 0.0.0.0 &
NODE_PID=$!

sleep 5

echo "Deploying contracts..."
npx hardhat run scripts/deploy.js --network localhost

echo "Deployment complete. Keeping node alive..."
wait $NODE_PID
