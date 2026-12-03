
-- Run in Supabase SQL Editor. Row Level Security isolates every user's portfolio.
create extension if not exists pgcrypto;

create table if not exists public.transactions (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 trade_date date not null,
 asset_type text not null check (asset_type in ('crypto','stock','fund','other')),
 symbol text not null,
 asset_name text,
 side text not null check (side in ('buy','sell')),
 quantity numeric(30,12) not null check (quantity > 0),
 unit_price numeric(30,12) not null check (unit_price >= 0),
 fees numeric(30,12) not null default 0 check (fees >= 0),
 note text,
 created_at timestamptz not null default now()
);
create index if not exists transactions_user_date on public.transactions(user_id,trade_date);

create table if not exists public.asset_prices (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 symbol text not null,
 price numeric(30,12) not null check(price >= 0),
 updated_at timestamptz not null default now(),
 unique(user_id,symbol)
);
create table if not exists public.price_alerts (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 symbol text not null,
 target_price numeric(30,12) not null check(target_price >= 0),
 direction text not null check(direction in ('above','below')),
 active boolean not null default true,
 created_at timestamptz not null default now()
);
alter table public.transactions enable row level security;
alter table public.asset_prices enable row level security;
alter table public.price_alerts enable row level security;
create policy "own transactions" on public.transactions for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "own prices" on public.asset_prices for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "own alerts" on public.price_alerts for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
-- Enable Realtime for tables if you want instant multi-device refresh:
alter publication supabase_realtime add table public.transactions;
alter publication supabase_realtime add table public.asset_prices;
