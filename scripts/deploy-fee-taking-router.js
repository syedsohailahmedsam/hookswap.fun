/**
 * Deploy FeeTakingRouter
 *   npx hardhat run scripts/deploy-fee-taking-router.js --network <network>
 */
const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deployer:", deployer.address);

  const FeeTakingRouter = await hre.ethers.getContractFactory("FeeTakingRouter");
  const router = await FeeTakingRouter.deploy(/* feeReceiver, bps, etc. from env */);
  await router.waitForDeployment();
  console.log("FeeTakingRouter:", await router.getAddress());
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
