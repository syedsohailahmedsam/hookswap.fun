-- HookSwap: NFT income market listings metadata (off-chain index)

create table if not exists public.nft_income_listings (
  id              bigserial primary key,
  chain_id        integer not null,
  nft_address     text not null,
  token_id        text not null,
  seller_address  text not null,
  price_wei       numeric,
  active          boolean not null default true,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists nft_income_listings_chain_nft_idx
  on public.nft_income_listings (chain_id, lower(nft_address));

alter table public.nft_income_listings enable row level security;

drop policy if exists "nft_income_listings_public_read" on public.nft_income_listings;
create policy "nft_income_listings_public_read"
  on public.nft_income_listings for select
  using (active = true);
