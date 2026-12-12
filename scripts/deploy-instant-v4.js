/**
 * Deploy Instant V4 factory + seeder + token deployer
 */
const hre = require("hardhat");

async function main() {
  console.log("Deploying Instant V4 stack on", hre.network.name);
}

main().catch(console.error);
