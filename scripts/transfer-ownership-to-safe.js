/**
 * Transfer ownership of deployed contracts to a Safe
 */
const hre = require("hardhat");

async function main() {
  const safe = process.env.SAFE_ADDRESS;
  if (!safe) throw new Error("SAFE_ADDRESS required");
  console.log("Transferring ownership to", safe);
}

main().catch(console.error);
