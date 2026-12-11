# HookSwap Supabase setup

Tables use `chain_id`, so multi-chain (including Robinhood 4663) works as-is.

## Setup
1. Create a Supabase project
2. Run the SQL files in order (`001_...` through `006_...` or `ALL.sql`)
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local`

See individual migration files for token slugs, site options, storage, NFT income listings, and app KV.
