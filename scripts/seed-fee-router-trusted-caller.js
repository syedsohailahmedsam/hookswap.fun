/**
 * Seed trusted callers on FeeTakingRouter
 */
const hre = require("hardhat");

async function main() {
  console.log("Seeding trusted callers on", hre.network.name);
}

main().catch(console.error);
