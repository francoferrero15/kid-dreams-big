import type { Category, PieceWithImages } from './types'
import { supabase } from './supabase'
import { MOCK_PIECES } from './mock-data'

interface GetPiecesOptions {
  category?: Category
  limit?: number
}

export function isSold(piece: Pick<PieceWithImages, 'status'>): boolean {
  return piece.status === 'sold'
}

function filterMock(opts?: GetPiecesOptions): PieceWithImages[] {
  let results = [...MOCK_PIECES]
  if (opts?.category) {
    results = results.filter((p) => p.category === opts.category)
  }
  if (opts?.limit) {
    results = results.slice(0, opts.limit)
  }
  return results
}

export async function getPieces(opts?: GetPiecesOptions): Promise<PieceWithImages[]> {
  if (!supabase) return filterMock(opts)

  try {
    let query = supabase
      .from('pieces')
      .select('*, piece_images(*)')
      .order('created_at', { ascending: false })

    if (opts?.category) {
      query = query.eq('category', opts.category)
    }
    if (opts?.limit) {
      query = query.limit(opts.limit)
    }

    const { data, error } = await query

    if (error || !data) return filterMock(opts)

    return data as PieceWithImages[]
  } catch {
    return filterMock(opts)
  }
}

export async function getFeaturedPieces(): Promise<PieceWithImages[]> {
  if (!supabase) {
    return MOCK_PIECES.filter((p) => p.is_featured)
  }

  try {
    const { data, error } = await supabase
      .from('pieces')
      .select('*, piece_images(*)')
      .eq('is_featured', true)
      .order('created_at', { ascending: false })

    if (error || !data) return MOCK_PIECES.filter((p) => p.is_featured)

    return data as PieceWithImages[]
  } catch {
    return MOCK_PIECES.filter((p) => p.is_featured)
  }
}

export async function getPieceBySlug(slug: string): Promise<PieceWithImages | null> {
  if (!supabase) {
    return MOCK_PIECES.find((p) => p.slug === slug) ?? null
  }

  try {
    const { data, error } = await supabase
      .from('pieces')
      .select('*, piece_images(*)')
      .eq('slug', slug)
      .single()

    if (error || !data) return MOCK_PIECES.find((p) => p.slug === slug) ?? null

    return data as PieceWithImages
  } catch {
    return MOCK_PIECES.find((p) => p.slug === slug) ?? null
  }
}

export async function getRelatedPieces(
  category: Category,
  excludeSlug: string,
  limit = 3,
): Promise<PieceWithImages[]> {
  if (!supabase) {
    return MOCK_PIECES.filter(
      (p) => p.category === category && p.slug !== excludeSlug,
    ).slice(0, limit)
  }

  try {
    const { data, error } = await supabase
      .from('pieces')
      .select('*, piece_images(*)')
      .eq('category', category)
      .neq('slug', excludeSlug)
      .limit(limit)

    if (error || !data) {
      return MOCK_PIECES.filter(
        (p) => p.category === category && p.slug !== excludeSlug,
      ).slice(0, limit)
    }

    return data as PieceWithImages[]
  } catch {
    return MOCK_PIECES.filter(
      (p) => p.category === category && p.slug !== excludeSlug,
    ).slice(0, limit)
  }
}
