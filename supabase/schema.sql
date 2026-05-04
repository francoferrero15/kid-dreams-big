create table products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  product_number text not null,
  category text not null check (category in ('tops','bottoms','outerwear','accessories')),
  drop_name text,
  drop_status text default 'new' check (drop_status in ('new','archive')),
  price_ars integer not null,
  description text,
  materials text,
  sizes text[],
  is_featured boolean default false,
  is_sold_out boolean default false,
  created_at timestamptz default now()
);

create table product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references products(id) on delete cascade,
  url text not null,
  alt text,
  display_order int default 0,
  is_primary boolean default false
);

-- RLS
alter table products enable row level security;
alter table product_images enable row level security;

create policy "public read products" on products for select using (true);
create policy "public read product_images" on product_images for select using (true);
