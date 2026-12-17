-- مسك و عنبر storefront schema
-- Run in the Supabase SQL editor. No seed products or images are included.

create extension if not exists pgcrypto;

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_ar text not null,
  name_en text,
  tagline_ar text,
  description_ar text,
  image_url text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories(id) on delete set null,
  slug text not null unique,
  name_ar text not null,
  name_en text,
  short_description_ar text,
  description_ar text,
  how_to_use_ar text,
  price numeric(12,2) not null default 0 check (price >= 0),
  compare_at_price numeric(12,2) check (compare_at_price is null or compare_at_price >= 0),
  scent_notes text[] not null default '{}',
  notes_summary_ar text,
  ingredients text[] not null default '{}',
  variants jsonb not null default '[]'::jsonb,
  image_url text,
  gallery text[] not null default '{}',
  rating numeric(2,1) not null default 0 check (rating >= 0 and rating <= 5),
  reviews_count integer not null default 0 check (reviews_count >= 0),
  is_bestseller boolean not null default false,
  is_new boolean not null default false,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  stock integer not null default 0 check (stock >= 0),
  sku text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint valid_compare_price check (compare_at_price is null or compare_at_price >= price),
  constraint variants_is_array check (jsonb_typeof(variants) = 'array')
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  user_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  city text not null,
  address text not null,
  notes text,
  items jsonb not null default '[]'::jsonb,
  subtotal numeric(12,2) not null default 0 check (subtotal >= 0),
  shipping_cost numeric(12,2) not null default 0 check (shipping_cost >= 0),
  discount numeric(12,2) not null default 0 check (discount >= 0),
  total numeric(12,2) not null default 0 check (total >= 0),
  promo_code text,
  payment_method text not null default 'cod' check (payment_method in ('cod', 'bank_transfer')),
  shipping_method text not null default 'standard' check (shipping_method in ('standard', 'express')),
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint items_is_array check (jsonb_typeof(items) = 'array')
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  source text not null default 'website',
  created_at timestamptz not null default now()
);

create table if not exists public.cart_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  variant_id text not null default 'default',
  quantity integer not null check (quantity > 0 and quantity <= 99),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, product_id, variant_id)
);

create index if not exists products_category_id_idx on public.products(category_id);
create index if not exists products_active_idx on public.products(is_active);
create index if not exists products_created_at_idx on public.products(created_at desc);
create index if not exists products_bestseller_idx on public.products(is_bestseller) where is_bestseller = true;
create index if not exists orders_user_id_idx on public.orders(user_id);
create index if not exists orders_created_at_idx on public.orders(created_at desc);
create index if not exists cart_items_user_id_idx on public.cart_items(user_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists categories_set_updated_at on public.categories;
create trigger categories_set_updated_at before update on public.categories
for each row execute function public.set_updated_at();
drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at before update on public.products
for each row execute function public.set_updated_at();
drop trigger if exists orders_set_updated_at on public.orders;
create trigger orders_set_updated_at before update on public.orders
for each row execute function public.set_updated_at();
drop trigger if exists cart_items_set_updated_at on public.cart_items;
create trigger cart_items_set_updated_at before update on public.cart_items
for each row execute function public.set_updated_at();

alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.cart_items enable row level security;

-- Table privileges work together with the RLS policies below. Without these
-- grants, PostgREST rejects requests before the policies can be evaluated.
grant usage on schema public to anon, authenticated;
grant select on public.categories, public.products to anon, authenticated;
grant insert on public.orders to anon;
grant select, insert on public.orders to authenticated;
grant insert on public.newsletter_subscribers to anon, authenticated;
grant select, insert, update, delete on public.cart_items to authenticated;

-- Public visitors can browse active catalog rows only.
drop policy if exists "Public active categories are readable" on public.categories;
create policy "Public active categories are readable" on public.categories
for select to anon, authenticated using (is_active = true);

drop policy if exists "Public active products are readable" on public.products;
create policy "Public active products are readable" on public.products
for select to anon, authenticated using (is_active = true);

-- Guests can submit orders but cannot read other orders through the API.
drop policy if exists "Guests and users can create orders" on public.orders;
create policy "Guests and users can create orders" on public.orders
for insert to anon, authenticated
with check (user_id is null or auth.uid() = user_id);

drop policy if exists "Users can read their own orders" on public.orders;
create policy "Users can read their own orders" on public.orders
for select to authenticated using (auth.uid() = user_id);

-- Subscriptions can be created publicly; subscriber data stays private.
drop policy if exists "Anyone can subscribe to newsletter" on public.newsletter_subscribers;
create policy "Anyone can subscribe to newsletter" on public.newsletter_subscribers
for insert to anon, authenticated with check (true);

-- Remote carts are private to their authenticated owners.
drop policy if exists "Users can read own cart" on public.cart_items;
create policy "Users can read own cart" on public.cart_items
for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Users can add own cart items" on public.cart_items;
create policy "Users can add own cart items" on public.cart_items
for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "Users can update own cart items" on public.cart_items;
create policy "Users can update own cart items" on public.cart_items
for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Users can delete own cart items" on public.cart_items;
create policy "Users can delete own cart items" on public.cart_items
for delete to authenticated using (auth.uid() = user_id);

-- Catalog/content administration should use the Supabase dashboard or a trusted
-- server with the service_role key. Never expose service_role in this Vite app.
