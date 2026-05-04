import type { Category, DropStatus, ProductWithImages } from './types'
import { supabase } from './supabase'
import { MOCK_PRODUCTS } from './mock-data'

interface GetProductsOptions {
  dropStatus?: DropStatus
  category?: Category
  limit?: number
}

function filterMock(opts?: GetProductsOptions): ProductWithImages[] {
  let results = [...MOCK_PRODUCTS]
  if (opts?.dropStatus) {
    results = results.filter((p) => p.drop_status === opts.dropStatus)
  }
  if (opts?.category) {
    results = results.filter((p) => p.category === opts.category)
  }
  if (opts?.limit) {
    results = results.slice(0, opts.limit)
  }
  return results
}

export async function getProducts(opts?: GetProductsOptions): Promise<ProductWithImages[]> {
  if (!supabase) return filterMock(opts)

  try {
    let query = supabase
      .from('products')
      .select('*, product_images(*)')
      .order('created_at', { ascending: false })

    if (opts?.dropStatus) {
      query = query.eq('drop_status', opts.dropStatus)
    }
    if (opts?.category) {
      query = query.eq('category', opts.category)
    }
    if (opts?.limit) {
      query = query.limit(opts.limit)
    }

    const { data, error } = await query

    if (error || !data) return filterMock(opts)

    return data as ProductWithImages[]
  } catch {
    return filterMock(opts)
  }
}

export async function getFeaturedProducts(): Promise<ProductWithImages[]> {
  if (!supabase) {
    return MOCK_PRODUCTS.filter((p) => p.is_featured)
  }

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*, product_images(*)')
      .eq('is_featured', true)
      .order('created_at', { ascending: false })

    if (error || !data) return MOCK_PRODUCTS.filter((p) => p.is_featured)

    return data as ProductWithImages[]
  } catch {
    return MOCK_PRODUCTS.filter((p) => p.is_featured)
  }
}

export async function getProductBySlug(slug: string): Promise<ProductWithImages | null> {
  if (!supabase) {
    return MOCK_PRODUCTS.find((p) => p.slug === slug) ?? null
  }

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*, product_images(*)')
      .eq('slug', slug)
      .single()

    if (error || !data) return MOCK_PRODUCTS.find((p) => p.slug === slug) ?? null

    return data as ProductWithImages
  } catch {
    return MOCK_PRODUCTS.find((p) => p.slug === slug) ?? null
  }
}

export async function getRelatedProducts(
  category: Category,
  excludeSlug: string,
  limit = 3,
): Promise<ProductWithImages[]> {
  if (!supabase) {
    return MOCK_PRODUCTS.filter(
      (p) => p.category === category && p.slug !== excludeSlug,
    ).slice(0, limit)
  }

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*, product_images(*)')
      .eq('category', category)
      .neq('slug', excludeSlug)
      .limit(limit)

    if (error || !data) {
      return MOCK_PRODUCTS.filter(
        (p) => p.category === category && p.slug !== excludeSlug,
      ).slice(0, limit)
    }

    return data as ProductWithImages[]
  } catch {
    return MOCK_PRODUCTS.filter(
      (p) => p.category === category && p.slug !== excludeSlug,
    ).slice(0, limit)
  }
}
