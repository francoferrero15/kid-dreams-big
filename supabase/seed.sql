-- Seed pieces — mirrors lib/mock-data.ts so the two stay in sync as a
-- reference. Swap placeholder: image URLs for real Supabase Storage URLs
-- once you have real photos (see README → Swapping Placeholders).
INSERT INTO pieces (id, slug, name, piece_number, category, year, medium, description, status, is_featured, created_at) VALUES
  ('00000000-0000-0000-0000-000000000001', 'seoul-dutch-white-ls', 'SEOUL DUTCH WHITE LS', '001', 'designed', '2024', '100% Ringspun Cotton — 280gsm', 'Heavyweight oversized long sleeve. Woven Seoul Dutch oval patch on left chest. Dropped shoulders, raw hem.', 'available', true, '2024-01-06T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000002', 'seoul-dutch-blue-ls', 'SEOUL DUTCH BLUE LS', '002', 'designed', '2024', '100% Ringspun Cotton — 280gsm', 'Same cut as the white, washed baby blue. Woven Seoul Dutch oval patch on left chest.', 'available', true, '2024-01-05T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000003', 'bailamos-pink-ls', 'BAILAMOS PINK LS', '003', 'designed', '2024', '100% Cotton — Garment Washed — 260gsm', 'Washed pink long sleeve. Screen-printed "bailamos" graphic with star cutout on front.', 'available', true, '2024-01-04T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000004', 'stripe-zip-hoodie', 'STRIPE ZIP HOODIE', '004', 'designed', '2024', '80% Cotton — 20% Polyester — 380gsm Fleece', 'Full-zip striped hoodie in mustard, navy and camel. Boxy fit, kangaroo pockets.', 'available', true, '2024-01-03T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000005', 'star-knit-hoodie', 'STAR KNIT HOODIE', '005', 'designed', '2023', '60% Wool — 40% Acrylic — Heavy Gauge Knit', 'Chunky-knit hooded sweater in navy. Intarsia pink star on front.', 'available', false, '2024-01-02T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000006', 'wagwan-knit-hoodie', 'WAG WAN KNIT HOODIE', '006', 'designed', '2023', '60% Wool — 40% Acrylic — Heavy Gauge Knit', 'Navy chunky-knit hoodie. Intarsia "WAG WAN" lettering with pink star accents.', 'sold', false, '2024-01-01T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000007', 'champion-ba-tee', 'CHAMPION BA TEE', '007', 'designed', '2023', '100% Ringspun Cotton — 300gsm', 'Navy heavyweight tee. Varsity-style print. Clean boxy fit.', 'available', false, '2023-12-31T00:00:00Z'),

  ('00000000-0000-0000-0000-000000000008', 'reworked-denim-01', 'REWORKED DENIM 01', '008', 'treated', '2024', 'Denim reciclado — teñido y blanqueado a mano', 'Campera de jean intervenida a mano: decoloración por zonas, parches cosidos y teñido natural. Pieza única.', 'available', true, '2024-03-01T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000009', 'bleached-flannel-02', 'BLEACHED FLANNEL 02', '009', 'treated', '2024', 'Franela recuperada — técnica de blanqueado', 'Camisa de franela de segunda mano, tratada con lavandina en patrón irregular.', 'available', false, '2024-02-15T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000010', 'patchwork-bomber-03', 'PATCHWORK BOMBER 03', '010', 'treated', '2023', 'Retazos de campera + parches bordados', 'Bomber reconstruida a partir de retazos de otras prendas.', 'sold', false, '2023-11-20T00:00:00Z'),

  ('00000000-0000-0000-0000-000000000011', 'fauna-pop', 'FAUNA POP', '011', 'paintings', '2024', 'Acrílico sobre tela', 'Figuras geométricas en rojo, naranja y amarillo sobre fondo rosa. Firmado "Borno".', 'available', true, '2024-04-01T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000012', 'triangulos-rojo', 'TRIÁNGULOS ROJO', '012', 'paintings', '2024', 'Técnica mixta sobre tela', 'Composición de triángulos superpuestos en negro sobre base roja con salpicado.', 'available', true, '2024-03-20T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000013', 'vinilo-intervenido', 'VINILO INTERVENIDO', '013', 'paintings', '2023', 'Pintura sobre tapa de vinilo', 'Intervención pictórica sobre una tapa de disco original.', 'sold', false, '2023-11-05T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000017', 'circulos-dorados', 'CÍRCULOS DORADOS', '017', 'paintings', '2023', 'Acrílico sobre papel negro', 'Anillos entrelazados en blanco y amarillo sobre fondo negro, con estrellas sueltas.', 'available', false, '2023-09-10T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000018', 'tetraptico-pop', 'TETRÁPTICO POP', '018', 'paintings', '2023', 'Serigrafía — 4 paneles', 'Mismo motivo repetido en cuatro paneles de color, estilo pop.', 'available', false, '2023-07-15T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000019', 'pinceladas-color', 'PINCELADAS COLOR', '019', 'paintings', '2023', 'Acrílico sobre tela', 'Pinceladas verticales en paleta saturada, ritmo tipo código de barras.', 'sold', false, '2023-06-05T00:00:00Z'),

  ('00000000-0000-0000-0000-000000000014', 'anillo-plata-01', 'ANILLO PLATA 01', '014', 'jewelry', '2024', 'Plata 925', 'Anillo macizo hecho a mano, terminación martillada.', 'available', true, '2024-05-01T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000015', 'anillo-sello-02', 'ANILLO SELLO 02', '015', 'jewelry', '2024', 'Plata 925 — grabado a mano', 'Anillo tipo sello con grabado personalizado.', 'available', false, '2024-04-20T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000016', 'colgante-estrella-03', 'COLGANTE ESTRELLA 03', '016', 'jewelry', '2023', 'Plata 925 — cadena incluida', 'Colgante con forma de estrella, cadena fina de plata.', 'sold', false, '2023-12-01T00:00:00Z'),

  ('00000000-0000-0000-0000-000000000020', 'alfombra-bloques-01', 'ALFOMBRA BLOQUES 01', '020', 'objects', '2024', 'Lana — tejido en bloques de color', 'Alfombra tejida en bloques de color, paleta crudo, celeste y bordó con detalle en negro. Flecos en los laterales.', 'available', true, '2024-06-01T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000021', 'almohadon-bloques-02', 'ALMOHADÓN BLOQUES 02', '021', 'objects', '2024', 'Lana bordada — misma paleta que la Alfombra Bloques 01', 'Almohadón a juego con la alfombra, terminación de borde festoneado.', 'available', true, '2024-06-01T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000022', 'living-bloques-03', 'LIVING BLOQUES 03', '022', 'objects', '2024', 'Set de manta y almohadón sobre sillón', 'El almohadón y la manta de la misma serie, en contexto sobre un sillón.', 'available', false, '2024-06-01T00:00:00Z'),
  ('00000000-0000-0000-0000-000000000023', 'cenicero-kiid', 'CENICERO KIIID', '023', 'objects', '2024', 'Cerámica esmaltada', 'Cenicero de cerámica con el wordmark "KIIID" y el texto "KIIID IS SOMETHING ELSE" bordeando la pieza.', 'available', false, '2024-07-01T00:00:00Z');

-- Seed piece images. Real photos exist for pieces 001–007 (see /public/products)
-- and for the paintings 011/012/013/017/018/019 (see /public/pieces); the rest
-- use the placeholder: convention until real photos are uploaded.
INSERT INTO piece_images (piece_id, url, alt, display_order, is_primary) VALUES
  ('00000000-0000-0000-0000-000000000001', '/products/tee-white.jpg', 'Seoul Dutch White LS', 0, true),
  ('00000000-0000-0000-0000-000000000002', '/products/tee-blue.jpg', 'Seoul Dutch Blue LS', 0, true),
  ('00000000-0000-0000-0000-000000000003', '/products/tee-pink.jpg', 'Bailamos Pink LS', 0, true),
  ('00000000-0000-0000-0000-000000000004', '/products/hoodie-stripe.jpg', 'Stripe Zip Hoodie', 0, true),
  ('00000000-0000-0000-0000-000000000005', '/products/hoodie-star.jpg', 'Star Knit Hoodie', 0, true),
  ('00000000-0000-0000-0000-000000000006', '/products/hoodie-wagwan.jpg', 'Wag Wan Knit Hoodie', 0, true),
  ('00000000-0000-0000-0000-000000000007', '/products/tee-champion.jpg', 'Champion BA Tee', 0, true),

  ('00000000-0000-0000-0000-000000000008', 'placeholder:REWORKED DENIM 01 · FRENTE', 'Reworked Denim 01 — Frente', 0, true),
  ('00000000-0000-0000-0000-000000000008', 'placeholder:REWORKED DENIM 01 · DORSO', 'Reworked Denim 01 — Dorso', 1, false),
  ('00000000-0000-0000-0000-000000000009', 'placeholder:BLEACHED FLANNEL 02 · FRENTE', 'Bleached Flannel 02', 0, true),
  ('00000000-0000-0000-0000-000000000010', 'placeholder:PATCHWORK BOMBER 03 · FRENTE', 'Patchwork Bomber 03', 0, true),

  ('00000000-0000-0000-0000-000000000011', '/pieces/cuadro-fauna-pop.jpg', 'Fauna Pop', 0, true),
  ('00000000-0000-0000-0000-000000000012', '/pieces/cuadro-triangulos-rojo.jpg', 'Triángulos Rojo', 0, true),
  ('00000000-0000-0000-0000-000000000013', '/pieces/cuadro-vinilo-intervenido.jpg', 'Vinilo Intervenido', 0, true),
  ('00000000-0000-0000-0000-000000000017', '/pieces/cuadro-circulos-dorados.jpg', 'Círculos Dorados', 0, true),
  ('00000000-0000-0000-0000-000000000018', '/pieces/cuadro-tetraptico-pop.jpg', 'Tetráptico Pop', 0, true),
  ('00000000-0000-0000-0000-000000000019', '/pieces/cuadro-pinceladas-color.jpg', 'Pinceladas Color', 0, true),

  ('00000000-0000-0000-0000-000000000014', 'placeholder:ANILLO PLATA 01', 'Anillo Plata 01', 0, true),
  ('00000000-0000-0000-0000-000000000015', 'placeholder:ANILLO SELLO 02', 'Anillo Sello 02', 0, true),
  ('00000000-0000-0000-0000-000000000016', 'placeholder:COLGANTE ESTRELLA 03', 'Colgante Estrella 03', 0, true),

  ('00000000-0000-0000-0000-000000000020', '/pieces/alfombra-01.jpg', 'Alfombra Bloques 01', 0, true),
  ('00000000-0000-0000-0000-000000000021', '/pieces/almohadon-01.jpg', 'Almohadón Bloques 02', 0, true),
  ('00000000-0000-0000-0000-000000000022', '/pieces/sillon-01.jpg', 'Living Bloques 03', 0, true),

  ('00000000-0000-0000-0000-000000000023', '/pieces/cenicero-kiid-frente.jpg', 'Cenicero KIIID — Frente', 0, true),
  ('00000000-0000-0000-0000-000000000023', '/pieces/cenicero-kiid-arriba.jpg', 'Cenicero KIIID — Arriba', 1, false);
