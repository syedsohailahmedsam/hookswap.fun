/**
 * Deploy DustSweeper / DustSweeperV2 across networks
 */
const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deployer:", deployer.address);

  const DustSweeper = await hre.ethers.getContractFactory("DustSweeper");
  const sweeper = await DustSweeper.deploy();
  await sweeper.waitForDeployment();
  console.log("DustSweeper:", await sweeper.getAddress());
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
