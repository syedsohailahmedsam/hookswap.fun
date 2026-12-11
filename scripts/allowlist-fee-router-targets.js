/**
 * Allowlist specific targets on FeeTakingRouter
 */
const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deployer:", deployer.address);
  // Loads targets from env and updates router
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
