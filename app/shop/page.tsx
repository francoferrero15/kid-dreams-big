import type { Metadata } from 'next'
import { Suspense } from 'react'
import { getProducts } from '@/lib/products'
import type { Category, DropStatus } from '@/lib/types'
import { ProductCard } from '@/components/shop/ProductCard'
import { FilterStrip } from '@/components/shop/FilterStrip'

interface ShopPageProps {
  searchParams: { drop?: string; category?: string }
}

export async function generateMetadata({ searchParams }: ShopPageProps): Promise<Metadata> {
  const isArchive = searchParams.drop === 'archive'
  return {
    title: isArchive ? 'Archivo' : 'New In',
    description: isArchive
      ? 'Archive pieces from Kid Dreams Big debut drop.'
      : 'New arrivals from Kid Dreams Big — DROP 01 WINTER.',
  }
}

function ShopHeader({ dropStatus, dropName }: { dropStatus: DropStatus; dropName: string }) {
  return (
    <div className="mb-6">
      <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-mid-grey">
        ★ {dropName}
      </span>
      <h1
        className="font-display font-black text-bone leading-none mt-2"
        style={{ fontSize: 'clamp(3.5rem, 10vw, 9rem)' }}
      >
        {dropStatus === 'new' ? 'NEW IN' : 'ARCHIVO'}
      </h1>
    </div>
  )
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const dropStatus: DropStatus = searchParams.drop === 'archive' ? 'archive' : 'new'
  const category =
    searchParams.category &&
    ['tops', 'bottoms', 'outerwear', 'accessories'].includes(searchParams.category)
      ? (searchParams.category as Category)
      : undefined

  const products = await getProducts({ dropStatus, category })

  const dropName =
    dropStatus === 'new' ? 'DROP 01 — WINTER' : 'DROP 00 — DEBUT'

  return (
    <div className="pt-14 min-h-screen">
      <div className="px-4 md:px-8 py-12 max-w-7xl mx-auto">
        <ShopHeader dropStatus={dropStatus} dropName={dropName} />

        <Suspense>
          <FilterStrip
            activeFilter={searchParams.category ?? 'all'}
            activeDrop={searchParams.drop ?? 'new'}
          />
        </Suspense>

        {products.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-mid-grey">
              No pieces found.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
