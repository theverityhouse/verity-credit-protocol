create table if not exists public.purchase_events (
  id uuid primary key default gen_random_uuid(),
  stan_order_id text not null unique,
  buyer_email text not null,
  product_name text not null,
  license_type text not null check (license_type in ('individual','household','family')),
  seats_total integer not null check (seats_total between 1 and 3),
  created_at timestamptz not null default now()
);
alter table public.purchase_events enable row level security;
create policy "Customers read their purchase events" on public.purchase_events for select using (lower(buyer_email)=lower(coalesce(auth.jwt()->>'email','')));
