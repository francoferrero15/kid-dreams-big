# Kid Dreams Big

Portfolio site for **Kid Dreams Big** — "Designed for those who refuse to dream small."

Not a store: no cart, no checkout, no payments. It's a portfolio across
several disciplines — ropa diseñada, ropa tratada, cuadros, objetos, and
(currently hidden, see below) joyería — with an "inquire" flow
(WhatsApp/email/Instagram) for anyone interested in a piece. Available in
Spanish, English, and French via a language switcher in the nav.

Built with Next.js 14 App Router, TypeScript strict mode, Tailwind CSS, and
Framer Motion. Supabase is optional — the site runs entirely on the mock data
in `lib/mock-data.ts` when it's not configured.

---

## Run Locally

```bash
npm install
npm run dev
```

The site runs at `http://localhost:3000`. No Supabase connection is required — mock data is used automatically when env vars are absent.

---

## The Categories

Categories are defined in one place: [`lib/categories.ts`](lib/categories.ts). Each has a `key` (used internally and in data) and a `slug` (its URL, e.g. `/cuadros`) — the display `label`/`tagline` actually shown on screen live per-language in [`lib/i18n/dictionaries.ts`](lib/i18n/dictionaries.ts) (see **Languages** below), keyed by the same `key`.

| Key | URL |
|-----|-----|
| `designed` | `/ropa-disenada` |
| `treated` | `/ropa-tratada` *(nombre provisorio, ver nota en el archivo)* |
| `paintings` | `/cuadros` |
| `objects` | `/objetos` |
| `jewelry` | `/joyeria` — **currently hidden**, see below |

**To rename a category's URL**: edit its `slug` in `lib/categories.ts`. **To rename what it's called on screen**: edit `label`/`tagline` for that key in each locale of `lib/i18n/dictionaries.ts`.

**To hide/show a category** without deleting its data: `lib/categories.ts` has a `HIDDEN_CATEGORIES` set — add or remove a key there. A hidden category disappears from nav/footer/home/routing (`/joyeria` 404s while `jewelry` is in that set) but its pieces and dictionary entries stay intact, so bringing it back is a one-line change.

Every piece in `lib/mock-data.ts` (or the `pieces` table, if using Supabase) has a `category` field matching one of the `key`s above.

---

## Languages

The nav has an ES / EN / FR switcher ([`components/ui/LanguageSwitcher.tsx`](components/ui/LanguageSwitcher.tsx)). It's cookie-based, not URL-based — the site doesn't have `/en/...` routes, the same URL just renders in whatever language is stored in the `kdb_locale` cookie (defaults to Spanish). Clicking a language sets that cookie and refreshes the current route so every Server Component re-reads it.

All copy lives in one place: [`lib/i18n/dictionaries.ts`](lib/i18n/dictionaries.ts), one object per locale (`es`, `en`, `fr`), typed against a shared `Dictionary` interface so TypeScript catches a missing translation in any language. **To add or edit copy**, find the matching key in all three locale objects and update every one.

Two things are deliberately **not** translated — they're the brand's slogan, kept in English everywhere the way a logo wouldn't be translated: the hero manifesto ("DESIGNED FOR THOSE WHO REFUSE TO DREAM SMALL") in `components/home/HeroCollage.tsx` / `components/home/Marquee.tsx`, and the matching end-mark quote in `app/about/page.tsx` / the footer tagline in `components/ui/Footer.tsx`.

**To add a fourth language**: add its code to `LOCALES` in `lib/i18n/dictionaries.ts` and add a matching `Dictionary` object to `DICTIONARIES` — the switcher, cookie handling, and every page pick it up automatically.

---

## Adding Pieces

**Via `lib/mock-data.ts` (no Supabase needed):** add an entry to the `MOCK_PIECES` array — copy an existing one as a template. Fields: `slug` (unique, used in the URL), `name`, `piece_number`, `category` (one of the keys from the table above), `year`, `medium` (materials/technique — free text), `description`, `status` (`'available'` or `'sold'`), `is_featured` (shows it on the homepage), and `piece_images` via the `makeImages()` helper.

**Via Supabase** (if configured): insert into `pieces`, then into `piece_images` referencing the new piece's `id`. See `supabase/schema.sql` and `supabase/seed.sql` for the shape.

---

## Swapping Placeholders for Real Photos

Pieces without real photos yet use `url: 'placeholder:LABEL'` — this renders a dark tile with the label instead of a broken image, so nothing looks unfinished.

1. Drop the photo in `/public` (e.g. `/public/pieces/retrato-01.jpg`) — or upload it to Supabase Storage if using Supabase.
2. Update the `url` in `lib/mock-data.ts` (or the `piece_images` table) to the real path/URL.
3. The placeholder check is automatic — no component changes needed.

---

## Supabase Setup (optional)

The site works with zero configuration on mock data. Only set this up if you want pieces to live in a database instead of `lib/mock-data.ts` (e.g. so you can add/edit pieces without a code deploy).

1. Create a Supabase project at [supabase.com](https://supabase.com).
2. In the SQL Editor, run `supabase/schema.sql` — creates `pieces` and `piece_images`, both public read-only (no service role key needed, since there's no write path from the client).
3. Run `supabase/seed.sql` to populate it with the same pieces as `lib/mock-data.ts`.
4. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local` (see `.env.local.example`).

If a query fails for any reason (table missing, project unreachable), every read in `lib/pieces.ts` falls back to mock data automatically.

---

## Adding Real WhatsApp, Instagram & Email

Search the codebase for the placeholder strings and replace them:

- `[WHATSAPP]` — replace with your WhatsApp number in international format without `+` (e.g. `5491112345678`). Appears in:
  - `components/ui/InquiryOverlay.tsx`
  - `components/portfolio/InquireCTA.tsx`
  - `app/contact/page.tsx`
- `[EMAIL]` — replace with your email address. Appears in:
  - `components/ui/InquiryOverlay.tsx`
  - `components/ui/Footer.tsx`
  - `app/contact/page.tsx`
- `kiddreamsbig` — the Instagram handle used in links across `InquiryOverlay.tsx`, `Footer.tsx`, and `contact/page.tsx`.

---

## About Page Copy

`app/about/page.tsx` has placeholder bio copy written in Kid Dreams Big's voice. Swap in the real first-person story, and replace the `RETRATO` placeholder with an actual portrait once you have one (same placeholder pattern as piece photos — see above).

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
3. If using Supabase, add the environment variables in Project Settings → Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy. Vercel auto-detects Next.js and builds correctly.
