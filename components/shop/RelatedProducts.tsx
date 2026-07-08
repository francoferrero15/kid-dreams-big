'use client'
import type { ProductWithImages } from '@/lib/types'
import { StarIcon } from '@/components/ui/StarIcon'
import { ProductCard } from './ProductCard'

interface RelatedProductsProps {
  products: ProductWithImages[]
}

export function RelatedProducts({ products }: RelatedProductsProps) {
  if (products.length === 0) return null

  return (
    <section className="border-t border-mid-grey/10 pt-16 mt-16">
      <div className="flex items-center gap-3 mb-8">
        <StarIcon size={16} />
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-mid-grey">
          RELATED
        </span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
