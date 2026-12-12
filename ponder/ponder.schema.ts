import { onchainTable, index } from "ponder";

export const token = onchainTable(
  "token",
  (t) => ({
    id: t.text().primaryKey(), // `${chainId}:${address}`
    chainId: t.integer().notNull(),
    address: t.hex().notNull(),
    name: t.text().notNull(),
    symbol: t.text().notNull(),
    mode: t.text().notNull(), // curve | instant_v3 | instant_v4
    creator: t.hex().notNull(),
    totalSupply: t.bigint().notNull(),
    graduationTarget: t.bigint().notNull(),
    graduated: t.boolean().notNull(),
    pool: t.hex(),
    positionId: t.bigint(),
    metadataURI: t.text(),
    createdAt: t.integer().notNull(),
    tradeCount: t.integer().notNull(),
    volumeNative: t.bigint().notNull(),
  }),
  (table) => ({
    chainCreatedIdx: index().on(table.chainId, table.createdAt),
  })
);

// Additional tables (trades, hooks, nft income, etc.) in full original source
