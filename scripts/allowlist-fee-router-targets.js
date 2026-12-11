// Allowlist targets for FeeTakingRouter
// Usage: hardhat run scripts/allowlist-fee-router-targets.js --network <network>
const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deployer:", deployer.address);
  // Implementation loads targets from env / config and calls setAllowedTarget on the router
  console.log("See full script in original source for complete allowlist logic");
}

main().catch((e) => { console.error(e); process.exit(1); });
