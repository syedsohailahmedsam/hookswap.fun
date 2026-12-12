-- HookSwap: generic app key/value metadata

create table if not exists public.app_kv (
  key         text primary key,
  value       jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now()
);

alter table public.app_kv enable row level security;

drop policy if exists "app_kv_public_read" on public.app_kv;
create policy "app_kv_public_read"
  on public.app_kv for select
  using (true);
