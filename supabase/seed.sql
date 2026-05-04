-- Seed products
INSERT INTO products (id, slug, name, product_number, category, drop_name, drop_status, price_ars, description, materials, sizes, is_featured, is_sold_out, created_at) VALUES
  ('00000000-0000-0000-0000-000000000001', 'dream-big-hoodie', 'DREAM BIG HOODIE', '001', 'tops', 'DROP 01 — WINTER', 'new', 89000, 'Heavy-weight garment-dyed fleece. Dropped shoulders. Embroidered red star on left chest. Ribbed cuffs and hem. Oversized fit — size down if you prefer a fitted look.', '100% Cotton Fleece — 450gsm', ARRAY['S','M','L','XL'], true, false, '2024-06-01T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000002', 'star-cargo-pants', 'STAR CARGO PANTS', '002', 'bottoms', 'DROP 01 — WINTER', 'new', 79000, 'Six-pocket cargo construction. Adjustable ankle cuffs. Tonal stitching throughout. Relaxed fit through the seat and thigh with a tapered leg.', '100% Cotton Twill — 320gsm', ARRAY['S','M','L','XL'], true, false, '2024-06-01T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000003', 'kid-jacket', 'KID JACKET', '003', 'outerwear', 'DROP 01 — WINTER', 'new', 125000, 'Shell jacket. Concealed zip closure. Internal mesh lining. Embroidered red star logo on left chest. Two external zip pockets. Adjustable hem drawcord.', 'Shell: 100% Nylon — Lining: 100% Polyester', ARRAY['S','M','L','XL'], true, false, '2024-06-01T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000004', 'bone-tee', 'BONE TEE', '004', 'tops', 'DROP 01 — WINTER', 'new', 45000, 'Heavyweight oversized cut. Screen-printed graphic on back. Side-seam stitching. Boxy silhouette with a slightly elongated hem.', '100% Ringspun Cotton — 280gsm', ARRAY['S','M','L','XL'], true, false, '2024-06-01T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000005', 'red-star-cap', 'RED STAR CAP', '005', 'accessories', 'DROP 01 — WINTER', 'new', 35000, '6-panel structured cap. Embroidered red star on front panel. Adjustable snap closure at back. Mid-profile crown.', '100% Cotton Canvas', ARRAY['ONE SIZE'], false, false, '2024-06-01T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000006', 'dream-shorts', 'DREAM SHORTS', '006', 'bottoms', 'DROP 01 — WINTER', 'new', 59000, 'Relaxed-fit shorts with elasticated waistband and drawcord. Side-seam pockets. Embroidered star on left thigh. Hits just above the knee.', '100% Cotton Twill — 280gsm', ARRAY['S','M','L','XL'], false, true, '2024-06-01T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000007', 'archive-hoodie-01', 'ARCHIVE HOODIE 01', '007', 'tops', 'DROP 00 — DEBUT', 'archive', 79000, 'The hoodie that started it all. Midweight fleece with a classic fit. Screen-printed logo on chest. Kangaroo pocket. The original Kid Dreams Big garment.', '100% Cotton Fleece — 380gsm', ARRAY['S','M','L','XL'], false, false, '2023-11-01T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000008', 'first-drop-tee', 'FIRST DROP TEE', '008', 'tops', 'DROP 00 — DEBUT', 'archive', 39000, 'Heavyweight oversized cut. Screen-printed graphic on back. Side-seam stitching. The debut piece. A collector''s item from where it all began.', '100% Ringspun Cotton — 260gsm', ARRAY['S','M','L','XL'], false, true, '2023-11-01T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000009', 'classic-cargo', 'CLASSIC CARGO', '009', 'bottoms', 'DROP 00 — DEBUT', 'archive', 69000, 'Six-pocket cargo construction. Straight leg cut. Adjustable ankle cuffs. The foundational bottom from the debut drop. Classic in every sense.', '100% Cotton Twill — 320gsm', ARRAY['S','M','L','XL'], false, false, '2023-11-01T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000010', 'vintage-jacket', 'VINTAGE JACKET', '010', 'outerwear', 'DROP 00 — DEBUT', 'archive', 115000, 'Shell jacket from the debut collection. Concealed zip closure. Internal mesh lining. Embroidered logo on left chest. A piece of brand history.', 'Shell: 100% Nylon — Lining: 100% Polyester', ARRAY['S','M','L','XL'], false, true, '2023-11-01T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000011', 'logo-socks', 'LOGO SOCKS', '011', 'accessories', 'DROP 00 — DEBUT', 'archive', 19000, 'Mid-calf length ribbed socks. Jacquard-knit Kid Dreams Big wordmark along the ankle. Red star on the toe. A subtle way to carry the brand.', '80% Cotton, 17% Polyamide, 3% Elastane', ARRAY['ONE SIZE'], false, false, '2023-11-01T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000012', 'archive-tee-02', 'ARCHIVE TEE 02', '012', 'tops', 'DROP 00 — DEBUT', 'archive', 42000, 'The second tee from the debut drop. Heavyweight oversized cut. Large back graphic. Slightly different colorway than the First Drop Tee — bone on black.', '100% Ringspun Cotton — 280gsm', ARRAY['S','M','L','XL'], false, false, '2023-11-01T00:00:00Z');

-- Seed product images
INSERT INTO product_images (id, product_id, url, alt, display_order, is_primary) VALUES
  -- PRODUCT 001 — DREAM BIG HOODIE
  ('00000000-0000-0001-0001-000000000001', '00000000-0000-0000-0000-000000000001', 'placeholder:PRODUCT 001 · FRONT', 'Dream Big Hoodie — Front', 0, true),
  ('00000000-0000-0001-0001-000000000002', '00000000-0000-0000-0000-000000000001', 'placeholder:PRODUCT 001 · BACK',  'Dream Big Hoodie — Back',  1, false),

  -- PRODUCT 002 — STAR CARGO PANTS
  ('00000000-0000-0001-0002-000000000001', '00000000-0000-0000-0000-000000000002', 'placeholder:PRODUCT 002 · FRONT', 'Star Cargo Pants — Front', 0, true),
  ('00000000-0000-0001-0002-000000000002', '00000000-0000-0000-0000-000000000002', 'placeholder:PRODUCT 002 · BACK',  'Star Cargo Pants — Back',  1, false),

  -- PRODUCT 003 — KID JACKET
  ('00000000-0000-0001-0003-000000000001', '00000000-0000-0000-0000-000000000003', 'placeholder:PRODUCT 003 · FRONT', 'Kid Jacket — Front', 0, true),
  ('00000000-0000-0001-0003-000000000002', '00000000-0000-0000-0000-000000000003', 'placeholder:PRODUCT 003 · BACK',  'Kid Jacket — Back',  1, false),

  -- PRODUCT 004 — BONE TEE
  ('00000000-0000-0001-0004-000000000001', '00000000-0000-0000-0000-000000000004', 'placeholder:PRODUCT 004 · FRONT', 'Bone Tee — Front', 0, true),
  ('00000000-0000-0001-0004-000000000002', '00000000-0000-0000-0000-000000000004', 'placeholder:PRODUCT 004 · BACK',  'Bone Tee — Back',  1, false),

  -- PRODUCT 005 — RED STAR CAP
  ('00000000-0000-0001-0005-000000000001', '00000000-0000-0000-0000-000000000005', 'placeholder:PRODUCT 005 · FRONT', 'Red Star Cap — Front', 0, true),
  ('00000000-0000-0001-0005-000000000002', '00000000-0000-0000-0000-000000000005', 'placeholder:PRODUCT 005 · BACK',  'Red Star Cap — Back',  1, false),

  -- PRODUCT 006 — DREAM SHORTS
  ('00000000-0000-0001-0006-000000000001', '00000000-0000-0000-0000-000000000006', 'placeholder:PRODUCT 006 · FRONT', 'Dream Shorts — Front', 0, true),
  ('00000000-0000-0001-0006-000000000002', '00000000-0000-0000-0000-000000000006', 'placeholder:PRODUCT 006 · BACK',  'Dream Shorts — Back',  1, false),

  -- PRODUCT 007 — ARCHIVE HOODIE 01
  ('00000000-0000-0001-0007-000000000001', '00000000-0000-0000-0000-000000000007', 'placeholder:PRODUCT 007 · FRONT', 'Archive Hoodie 01 — Front', 0, true),
  ('00000000-0000-0001-0007-000000000002', '00000000-0000-0000-0000-000000000007', 'placeholder:PRODUCT 007 · BACK',  'Archive Hoodie 01 — Back',  1, false),

  -- PRODUCT 008 — FIRST DROP TEE
  ('00000000-0000-0001-0008-000000000001', '00000000-0000-0000-0000-000000000008', 'placeholder:PRODUCT 008 · FRONT', 'First Drop Tee — Front', 0, true),
  ('00000000-0000-0001-0008-000000000002', '00000000-0000-0000-0000-000000000008', 'placeholder:PRODUCT 008 · BACK',  'First Drop Tee — Back',  1, false),

  -- PRODUCT 009 — CLASSIC CARGO
  ('00000000-0000-0001-0009-000000000001', '00000000-0000-0000-0000-000000000009', 'placeholder:PRODUCT 009 · FRONT', 'Classic Cargo — Front', 0, true),
  ('00000000-0000-0001-0009-000000000002', '00000000-0000-0000-0000-000000000009', 'placeholder:PRODUCT 009 · BACK',  'Classic Cargo — Back',  1, false),

  -- PRODUCT 010 — VINTAGE JACKET
  ('00000000-0000-0001-0010-000000000001', '00000000-0000-0000-0000-000000000010', 'placeholder:PRODUCT 010 · FRONT', 'Vintage Jacket — Front', 0, true),
  ('00000000-0000-0001-0010-000000000002', '00000000-0000-0000-0000-000000000010', 'placeholder:PRODUCT 010 · BACK',  'Vintage Jacket — Back',  1, false),

  -- PRODUCT 011 — LOGO SOCKS
  ('00000000-0000-0001-0011-000000000001', '00000000-0000-0000-0000-000000000011', 'placeholder:PRODUCT 011 · FRONT', 'Logo Socks — Front', 0, true),
  ('00000000-0000-0001-0011-000000000002', '00000000-0000-0000-0000-000000000011', 'placeholder:PRODUCT 011 · BACK',  'Logo Socks — Back',  1, false),

  -- PRODUCT 012 — ARCHIVE TEE 02
  ('00000000-0000-0001-0012-000000000001', '00000000-0000-0000-0000-000000000012', 'placeholder:PRODUCT 012 · FRONT', 'Archive Tee 02 — Front', 0, true),
  ('00000000-0000-0001-0012-000000000002', '00000000-0000-0000-0000-000000000012', 'placeholder:PRODUCT 012 · BACK',  'Archive Tee 02 — Back',  1, false);
