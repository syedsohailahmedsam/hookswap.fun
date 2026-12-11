/**
 * Configure Instant V4 factory post-deploy
 */
const hre = require("hardhat");

async function main() {
  console.log("Configuring Instant V4 on", hre.network.name);
}

main().catch(console.error);
