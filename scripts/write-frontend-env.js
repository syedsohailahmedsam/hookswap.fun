/**
 * Generate deployments/<chainId>.<network>.frontend.env from a deployment JSON.
 *
 *   npx hardhat run scripts/write-frontend-env.js --network sepolia
 *
 * Offline mode (no RPC needed - chainId + network name come from the artifact):
 *   CHAIN_ID=11155111 node scripts/write-frontend-env.js
 */
const fs = require("fs");
const path = require("path");

async function main() {
  const chainId = process.env.CHAIN_ID || "4663";
  const network = process.env.HARDHAT_NETWORK || process.env.NETWORK || "robinhood";
  const artifactPath = path.join(
    __dirname,
    "..",
    "deployments",
    `${chainId}.${network}.json`
  );

  if (!fs.existsSync(artifactPath)) {
    console.error("Deployment artifact not found:", artifactPath);
    process.exit(1);
  }

  const data = JSON.parse(fs.readFileSync(artifactPath, "utf8"));
  const lines = [
    `# Auto-generated frontend env for chain ${chainId} (${network})`,
    `# Generated at ${new Date().toISOString()}`,
    "",
  ];

  for (const [key, value] of Object.entries(data.addresses || data)) {
    if (typeof value === "string" && value.startsWith("0x")) {
      const envKey = `NEXT_PUBLIC_${key.replace(/([A-Z])/g, "_$1").toUpperCase()}`;
      lines.push(`${envKey}=${value}`);
    }
  }

  const outPath = path.join(
    path.dirname(artifactPath),
    `${chainId}.${network}.frontend.env`
  );
  fs.writeFileSync(outPath, lines.join("\n") + "\n");
  console.log("Wrote", outPath);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
