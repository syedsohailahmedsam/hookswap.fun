-- Sample volume verification query for HookSwap
-- Replace placeholders with actual contract addresses / event signatures

SELECT
  date_trunc('day', block_time) AS day,
  sum(amount_usd) AS volume_usd,
  count(*) AS trades
FROM dex.trades
WHERE project = 'hookswap'  -- or filter by contract address
  AND block_time >= now() - interval '30' day
GROUP BY 1
ORDER BY 1 DESC;
