-- ── Portfolio ────────────────────────────────────────────────────────────
-- This replaces the old e-commerce schema (products/orders/variants). If
-- you're migrating an existing Supabase project that still has those tables,
-- drop them first:
--   drop table if exists order_items, orders, product_variants, product_images, products cascade;
--   drop function if exists decrement_variant_stock;

create table pieces (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  piece_number text not null,
  category text not null check (category in ('designed', 'treated', 'paintings', 'jewelry', 'objects')),
  year text,
  medium text,
  description text,
  status text not null default 'available' check (status in ('available', 'sold')),
  is_featured boolean default false,
  created_at timestamptz default now()
);

create table piece_images (
  id uuid primary key default gen_random_uuid(),
  piece_id uuid references pieces(id) on delete cascade,
  url text not null,
  alt text,
  display_order int default 0,
  is_primary boolean default false
);

-- ── Row Level Security ───────────────────────────────────────────────────
-- Read-only portfolio, public. There's no write path from the client at
-- all — pieces are added/edited directly in the Supabase dashboard or SQL
-- editor, so no service-role key or write policies are needed.

alter table pieces enable row level security;
alter table piece_images enable row level security;

create policy "public read pieces" on pieces for select using (true);
create policy "public read piece_images" on piece_images for select using (true);
