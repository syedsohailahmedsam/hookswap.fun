# Deployment Guide

## Prerequisites
- Node 20+
- Funded deployer key
- RPC URLs and explorer API keys in `.env`

## Quick start
```bash
cp .env.example .env
# fill DEPLOYER_KEY, RPCs, fee receiver, etc.
npm install
npx hardhat compile
npx hardhat run scripts/deploy-oneshot.js --network robinhood
npx hardhat run scripts/write-frontend-env.js --network robinhood
```

## Key scripts
- `deploy-oneshot.js` — full stack
- `deploy-mechanics-only.js` — factories + routers
- `deploy-hook-nft.js` / `deploy-hookers-robinhood.js`
- `deploy-fee-taking-router.js` / `deploy-dust-sweepers.js`
- `seed-*-allowlist.js` / `verify-all.js` / `transfer-ownership-to-safe.js`

See also `DEPLOY-HOOK-NFT.md`, `DEPLOY-HOOKERS.md`, `DEPLOY-HOOKS-FEE-ROUTER.md`, `DEPLOY-NFT-INCOME-MARKET.md`.

Always verify contracts and transfer ownership to a Safe after deploy.
