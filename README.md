# Kid Dreams Big

Streetwear brand website for **Kid Dreams Big** — "Designed for those who refuse to dream small."

Built with Next.js 14 App Router, TypeScript strict mode, Tailwind CSS, Supabase, and Framer Motion.

---

## Environment Variables

Create a `.env.local` file at the project root (copy from `.env.local.example`):

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

If these are not set, the site runs entirely on mock data — no Supabase connection required to develop locally.

---

## Supabase Setup

1. Create a new Supabase project at [supabase.com](https://supabase.com).
2. In the SQL Editor, run `supabase/schema.sql` to create the tables and RLS policies.
3. Run `supabase/seed.sql` to populate the 12 placeholder products and their images.
4. Row Level Security is enabled by default — the schema grants public read access only.

---

## Run Locally

```bash
npm install
npm run dev
```

The site runs at `http://localhost:3000`. No Supabase connection is required — mock data is used automatically when env vars are absent.

---

## Adding Products

**Via Supabase Dashboard:**
- Go to your project → Table Editor → `products`
- Insert a new row with all required fields
- Then add rows to `product_images` referencing the new product's `id`

**Via SQL:**
```sql
INSERT INTO products (slug, name, product_number, category, drop_name, drop_status, price_ars, description, materials, sizes, is_featured, is_sold_out)
VALUES ('my-product', 'MY PRODUCT', '013', 'tops', 'DROP 02', 'new', 55000, 'Description here.', '100% Cotton', ARRAY['S','M','L','XL'], false, false);
```

---

## Swapping Placeholders for Real Photos

1. Upload your photos to Supabase Storage under a public bucket (e.g. `product-images`).
2. Copy the public URL — it will look like `https://xxxx.supabase.co/storage/v1/object/public/product-images/filename.jpg`.
3. In the `product_images` table, update the `url` column for the relevant row:
```sql
UPDATE product_images SET url = 'https://xxxx.supabase.co/storage/v1/object/public/product-images/001-front.jpg'
WHERE id = '00000000-0000-0001-0001-000000000001';
```
The `PlaceholderImage` component is automatically bypassed when the URL does not start with `placeholder:`.

---

## Adding Real WhatsApp & Email

Search the codebase for the placeholder strings and replace them:

- `[WHATSAPP]` — replace with your WhatsApp number in international format without `+` (e.g. `5491112345678`). Appears in:
  - `components/ui/InquiryOverlay.tsx`
  - `components/shop/InquireCTA.tsx`
- `[EMAIL]` — replace with your email address. Appears in:
  - `components/ui/InquiryOverlay.tsx`
  - `components/ui/Footer.tsx`
  - `app/contact/page.tsx`

---

## Font Upgrade Path

The site uses **Playfair Display** (Google Fonts) as a free stand-in for Tiempos Headline Black. To upgrade:

1. License Tiempos Headline Black from [Klim Type Foundry](https://klim.co.nz/).
2. Place the font files in `/public/fonts/`.
3. In `app/layout.tsx`, replace the `Playfair_Display` import with a `next/font/local` declaration:
```tsx
import localFont from 'next/font/local'

const tiempos = localFont({
  src: [
    { path: '../public/fonts/TiemposHeadline-Black.woff2', weight: '900', style: 'normal' },
    { path: '../public/fonts/TiemposHeadline-BlackItalic.woff2', weight: '900', style: 'italic' },
  ],
  variable: '--font-display',
})
```
4. Remove the `Playfair_Display` import and update the `className` on `<html>` accordingly.

---

## Deploy to Vercel

1. Push the repository to GitHub.
2. Connect the repo in [Vercel](https://vercel.com) → New Project.
3. Add the environment variables in Project Settings → Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy. Vercel auto-detects Next.js and builds correctly.
