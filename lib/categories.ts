import type { Category } from './types'

export interface CategoryMeta {
  key: Category
  slug: string
  label: string
  tagline: string
}

// Single source of truth for the portfolio sections. Every page, nav link
// and card reads labels/slugs from here — change a category's name or URL
// in one place and it updates everywhere.
//
// NOTE: "treated" is a placeholder key — Franco still owes the real name for
// this line (reworked/distressed clothing). Once he sends it, just update
// `label` (and `slug`/`tagline` if he wants those to change too) below.
// Nothing else in the codebase needs to change.
const ALL_CATEGORIES: CategoryMeta[] = [
  {
    key: 'designed',
    slug: 'ropa-disenada',
    label: 'ROPA DISEÑADA',
    tagline: 'Piezas originales, diseñadas de cero.',
  },
  {
    key: 'treated',
    slug: 'ropa-tratada',
    label: 'ROPA TRATADA', // ← placeholder, pendiente nombre definitivo
    tagline: 'Prendas intervenidas y transformadas a mano.',
  },
  {
    key: 'paintings',
    slug: 'cuadros',
    label: 'CUADROS',
    tagline: 'Obras sobre tela.',
  },
  {
    key: 'jewelry',
    slug: 'joyeria',
    label: 'JOYERÍA',
    tagline: 'Anillos y piezas hechas a mano.',
  },
  {
    key: 'objects',
    slug: 'objetos',
    label: 'OBJETOS',
    tagline: 'Objetos y textiles para el hogar.',
  },
]

// Hidden while a category has no real photos yet — only placeholder pieces
// (jewelry was here too until real ring photos landed 2026-09-02; treated
// went back in the same day, still placeholder-only). Pieces/dictionary
// entries stay in place even when hidden — remove the key from this set the
// moment real photos exist to bring the category back with zero other
// changes.
const HIDDEN_CATEGORIES = new Set<Category>(['treated'])

// What the site actually shows — nav, footer, home page, and the [category]
// route's generateStaticParams all read from this.
export const CATEGORIES: CategoryMeta[] = ALL_CATEGORIES.filter(
  (c) => !HIDDEN_CATEGORIES.has(c.key),
)

// Lookups search every category, hidden ones included, so a hidden
// category's own pieces (still in mock-data) never crash a page that
// references them directly by category key — they just aren't linked to
// from anywhere while hidden.
export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return ALL_CATEGORIES.find((c) => c.slug === slug && !HIDDEN_CATEGORIES.has(c.key))
}

export function getCategoryByKey(key: Category): CategoryMeta {
  const found = ALL_CATEGORIES.find((c) => c.key === key)
  if (!found) throw new Error(`Unknown category key: ${key}`)
  return found
}
