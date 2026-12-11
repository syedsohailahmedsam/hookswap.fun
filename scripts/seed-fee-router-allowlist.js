/**
 * Seed FeeTakingRouter allowed targets
 */
const hre = require("hardhat");

async function main() {
  console.log("Seeding fee router allowlist on", hre.network.name);
  // Reads EXTRA_TARGETS / config and calls setAllowedTarget
}

main().catch(console.error);
