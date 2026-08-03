create extension if not exists pgcrypto;
create table if not exists public.purchases (
  id uuid primary key default gen_random_uuid(), stan_order_id text not null unique,
  buyer_email text not null, product_name text not null, license_type text not null check (license_type in ('individual','household','family')),
  seats_total integer not null default 1 check (seats_total between 1 and 3), status text not null default 'paid', created_at timestamptz not null default now()
);
create table if not exists public.access_grants (
  id uuid primary key default gen_random_uuid(), purchase_id uuid not null references public.purchases(id) on delete cascade,
  email text not null, user_id uuid references auth.users(id) on delete set null, role text not null default 'member' check (role in ('owner','member')),
  status text not null default 'active', created_at timestamptz not null default now(), unique(purchase_id,email)
);
create unique index if not exists access_grants_active_email on public.access_grants(lower(email)) where status='active';
create table if not exists public.protocol_states (
  user_id uuid primary key references auth.users(id) on delete cascade, state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.purchases enable row level security;
alter table public.access_grants enable row level security;
alter table public.protocol_states enable row level security;
create policy "Customers read their own grant" on public.access_grants for select using (lower(email)=lower(coalesce(auth.jwt()->>'email','')));
create policy "Customers read their purchase" on public.purchases for select using (exists(select 1 from public.access_grants g where g.purchase_id=id and lower(g.email)=lower(coalesce(auth.jwt()->>'email',''))));
create policy "Customers read their protocol" on public.protocol_states for select using (auth.uid()=user_id and exists(select 1 from public.access_grants g where lower(g.email)=lower(coalesce(auth.jwt()->>'email','')) and g.status='active'));
create policy "Customers create their protocol" on public.protocol_states for insert with check (auth.uid()=user_id and exists(select 1 from public.access_grants g where lower(g.email)=lower(coalesce(auth.jwt()->>'email','')) and g.status='active'));
create policy "Customers update their protocol" on public.protocol_states for update using (auth.uid()=user_id and exists(select 1 from public.access_grants g where lower(g.email)=lower(coalesce(auth.jwt()->>'email','')) and g.status='active')) with check (auth.uid()=user_id);
create policy "Customers delete their protocol" on public.protocol_states for delete using (auth.uid()=user_id and exists(select 1 from public.access_grants g where lower(g.email)=lower(coalesce(auth.jwt()->>'email','')) and g.status='active'));
