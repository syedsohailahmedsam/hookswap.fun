-- HookSwap: durable site feature flags (/options panel)

create table if not exists public.site_options (
  id          integer primary key default 1 check (id = 1),
  options     jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now()
);

insert into public.site_options (id, options)
values (1, '{}'::jsonb)
on conflict (id) do nothing;

alter table public.site_options enable row level security;

drop policy if exists "site_options_public_read" on public.site_options;
create policy "site_options_public_read"
  on public.site_options for select
  using (true);
