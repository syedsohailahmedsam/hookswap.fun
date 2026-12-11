/**
 * Smoke tests against a live testnet deployment
 */
const hre = require("hardhat");

async function main() {
  console.log("Running smoke tests on", hre.network.name);
}

main().catch(console.error);
