/**
 * Deploy HookNFT (+ new HookVault bytecode embedded via HookNFT constructor path).
 *
 *   npx hardhat run scripts/deploy-hook-nft.js --network robinhood
 *
 * Env:
 *   HOOK_FACTORY (default Robinhood factory)
 */
const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

const HOOK_FACTORY =
  process.env.HOOK_FACTORY ||
  process.env.NEXT_PUBLIC_HOOK_FACTORY_ROBINHOOD ||
  "";

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deployer:", deployer.address);
  console.log("Network:", hre.network.name);

  if (!HOOK_FACTORY) {
    console.warn("HOOK_FACTORY not set — using empty / default");
  }

  const HookNFT = await hre.ethers.getContractFactory("HookNFT");
  const hookNFT = await HookNFT.deploy(/* constructor args from env / defaults */);
  await hookNFT.waitForDeployment();
  const addr = await hookNFT.getAddress();
  console.log("HookNFT deployed at:", addr);

  // Optionally write to deployments/
  const outDir = path.join(__dirname, "..", "deployments");
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
