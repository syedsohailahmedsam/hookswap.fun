// Write frontend .env.local from deployment addresses
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("Writing frontend env from deployments...");
  // Reads deployments/*.json and emits NEXT_PUBLIC_* vars
}

main().catch(console.error);
