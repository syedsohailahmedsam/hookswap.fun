/**
 * Verify deployed contracts on explorers
 */
const hre = require("hardhat");

async function main() {
  console.log("Verifying contracts on", hre.network.name);
  // Uses hardhat-verify with addresses from deployments/
}

main().catch(console.error);
