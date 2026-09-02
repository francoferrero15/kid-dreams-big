# Kid Dreams Big — Design System

---

## Typography

### Display Font: Playfair Display (→ Tiempos Headline Black)

**Playfair Display** (Black 900, normal + italic) is loaded via `next/font/google` as a free production-ready stand-in for Tiempos Headline Black. Both are high-contrast transitional serifs with similar optical weight at large sizes.

**Upgrade path:** swap to `next/font/local` with licensed Tiempos Headline Black WOFF2 files — one variable swap in `app/layout.tsx`, zero component changes needed (both map to `--font-display` and the `font-display` Tailwind class).

**Usage rules:**
- Always at `font-black` (900) weight
- Mix `normal` and `italic` for rhythm — italic carries more attitude, use it for taglines and editorial moments
- Size: never below `1.5rem` for display font; prefer `clamp()` for responsive sizing
- Color: `text-bone` on dark backgrounds — never pure white

### Mono Font: JetBrains Mono

Used for all UI chrome: labels, product numbers, prices, navigation, form elements, metadata. Creates a technical, utilitarian contrast against the display serif.

**Usage rules:**
- Always `uppercase`
- Always with `tracking-[0.15em]` or more
- Sizes: `text-[10px]` for metadata labels, `text-xs` for navigation and prices, `text-sm` for CTAs
- Color: `text-mid-grey` for secondary info, `text-bone` for primary

### Body Font: Inter

Used only for paragraph text (descriptions, brand story, about page). Neutral and highly legible at small sizes.

**Usage rules:**
- `text-sm` or `text-base`
- `leading-relaxed`
- Color: `text-mid-grey` — body text is never bone or white, it recedes

---

## The Star — System Element

The red star (`/public/brand/star.svg`) is the primary brand mark. It is used across every section of the site and functions as a bullet point, separator, logo, and attention anchor.

### Rules
- **Always use the SVG file** via `<Image>` (`next/image`) or `<img>`. Never use a CSS star character (`★`), HTML entity, or Unicode — the hand-drawn imperfection of the SVG is the brand.
- The `★` character may appear only in plain-text contexts where SVG cannot be rendered (e.g. inside `<title>`, `<meta>`, markdown).
- **Never recolor** the star. It is always `#E63027` (brand-red), as defined inside the SVG fill.
- The `StarIcon` component wraps the SVG with optional `animate-star-pulse` for living/breathing moments.

### Size Scale
| Size | Usage |
|------|-------|
| `10px` | Inline list bullets (InquiryOverlay links) |
| `14px` | Hero CTA |
| `16px` | Section headers, about values |
| `20px` | Section headings |
| `28px` | Navigation (logo + inquiry button) |
| `40px` | Footer |
| `48px` | About page end mark |

---

## Industrial Labels — Off-White/Virgil Abloh Devices

A small set of typographic devices borrowed from Virgil Abloh's design language (Off-White, and the wider streetwear-as-industrial-design tradition), applied as accents on top of the existing system — no new fonts or colors, just a few recurring conventions. (Chrome Hearts' influence shows up as language, not iconography — "hecho a mano" / "pieza única" everywhere — deliberately *not* their cross/dagger motif, which they litigate aggressively.)

- **Quoted names.** Piece names and the brand name are always wrapped in curly quotes (`&ldquo;…&rdquo;`) wherever they appear as a heading — `PieceCard`, the piece detail `<h1>`, `About`. Reads as a label pointing at an object, not just a title.
- **`HangTag` component** (`components/ui/HangTag.tsx`). A small offset bone-colored swing tag with quoted mono caps text, rotated and pinned to a corner — used on the piece detail page gallery. Text comes from `dict.categories[key].tag` (e.g. `"ONE OF ONE"`, `"HANDMADE"`) in `lib/i18n/dictionaries.ts` — edit there to change a category's tag copy per locale.
- **`™` after the wordmark.** Appears after "Kid Dreams Big" in the Nav and after "KID DREAMS BIG" on the About page `<h1>` — always small/muted (`text-mid-grey`, reduced size), never as large as the name itself.
- **`c/o KID DREAMS BIG`.** A credit line in the Footer, above the copyright line (`dict.footer.credit`) — kept identical across all three locales on purpose, like the hero manifesto.
- **`"MANIFESTO"`** — quoted mono label above the closing tagline quote on the About page (`dict.about.manifestoLabel`).
- **Arrows as separators.** `→` on forward-moving CTAs ("VER TODO →", "CONOCER MÁS →"), `←` on back-links. Already established, just keep using it for new CTAs rather than introducing new iconography.

---

## Motion

### Easing Curve
All transitions use `cubic-bezier(0.65, 0, 0.35, 1)` — a strong ease-in-out that reads as deliberate and confident. Never use linear for UI transitions.

In Tailwind config: `ease-brand`
In Framer Motion: `ease: [0.65, 0, 0.35, 1]`

### Duration Scale
| Context | Duration |
|---------|----------|
| Page entrance (`template.tsx`) | 600ms |
| Hover transitions (color, opacity) | 300–400ms |
| Framer Motion panel/overlay | 300ms |
| Image crossfade (PieceCard) | 400ms |
| Polaroid entrance stagger | 80ms per item, 700ms each |
| Marquee | 40s linear infinite |
| Star pulse | 4s |
| Blink | 1.5s step-end |

### Motion Principles
- Page transitions: `opacity 0→1`, `y: 12→0` — subtle, not theatrical
- Stagger: always 80ms between siblings
- Hover: never scale above `1.08` to keep things editorial
- Marquee: must be seamless — the strip contains 8× the text so the loop is invisible

---

## Color

### Palette
| Token | Hex | Use |
|-------|-----|-----|
| `ink` | `#000000` | Page background — always |
| `bone` | `#F5F1EA` | Primary text, borders, CTA backgrounds on hover |
| `brand-red` | `#E63027` | Star, active states, hover accents |
| `mid-grey` | `#8A8A8A` | Secondary text, labels, muted UI |
| `kraft` | `#E4D8BC` | Hero polaroid frames only (see below) |

### Rules
- **`#FFFFFF` is never used.** `bone` (`#F5F1EA`) is the closest thing to white in the system — it reads warmer and less harsh.
- **Brand-red is accent-only.** Never use it as a full section background or large fill. Red appears on: the star SVG, active nav links, hover states on links. Swapping the hero polaroid frame color (`bone` → `kraft`, below) doesn't touch this — red stays exactly where it already was.
- **Background is always `ink`.** No section or component should have a light/bone background — everything floats on black.
- `mid-grey` fades information into the background. Primary content is `bone`. Secondary metadata is `mid-grey`. Never use grey for anything that needs to be acted upon.
- **`kraft` is scoped to one place**: the hero polaroid frames (`components/home/HeroCollage.tsx`) — chosen over `bone`/ink/mid-grey after a side-by-side comparison (warmer, more tactile, still enough contrast against `ink` to read as a physical object; black nearly disappeared into the background, grey read flat). Everywhere else that used to be `bone`-bordered — piece galleries, cards, `HangTag` — is untouched; don't spread `kraft` beyond the hero without a reason.

---

## Placeholder Strategy

All piece images use `url: 'placeholder:RETRATO 01'` format in `lib/mock-data.ts`.

### How It Works
- `isPlaceholder(url: string): boolean` — returns `true` if url is empty or starts with `placeholder:`
- `getPlaceholderLabel(url: string): string` — strips the prefix and returns the label
- `<PlaceholderImage label={...} />` renders a `#111111` `div` with the label in mono text — no external image requests, no broken images, pure CSS

### Swapping to Real Photos
1. Upload image to Supabase Storage (or drop it in `/public`)
2. Update `url` in `lib/mock-data.ts` (or the `piece_images` table, if using Supabase) to the full public URL
3. The `isPlaceholder` check will return `false` and `<Image>` from `next/image` will render instead
4. No component changes needed — the pattern is fully automatic

### Why `#111111` for placeholders
Slightly lighter than the `#000000` page background so placeholder image areas are perceptible as image containers. Dark enough that the site feels intentional, not broken.
