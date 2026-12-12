-- HookSwap: vanity token slugs
-- Paste into Supabase SQL Editor and Run.

create table if not exists public.token_slugs (
  slug            text primary key,
  chain_id        integer not null,
  token_address   text not null,
  owner_address   text not null,
  payment_tx      text,
  payment_chain_id integer,
  created_at      timestamptz not null default now(),
  deleted_at      timestamptz
);

create unique index if not exists token_slugs_chain_token_active
  on public.token_slugs (chain_id, lower(token_address))
  where deleted_at is null;

create unique index if not exists token_slugs_payment_tx_unique
  on public.token_slugs (payment_chain_id, lower(payment_tx))
  where payment_tx is not null;

create index if not exists token_slugs_owner_idx
  on public.token_slugs (lower(owner_address));

alter table public.token_slugs enable row level security;

drop policy if exists "token_slugs_public_read" on public.token_slugs;
create policy "token_slugs_public_read"
  on public.token_slugs for select
  using (deleted_at is null);
