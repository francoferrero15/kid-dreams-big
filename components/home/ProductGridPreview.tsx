import Link from 'next/link'
import Image from 'next/image'
import type { ProductWithImages } from '@/lib/types'
import { PlaceholderImage, isPlaceholder, getPlaceholderLabel } from '@/components/ui/PlaceholderImage'

interface ProductGridPreviewProps {
  products: ProductWithImages[]
}

function formatPrice(price: number): string {
  return `${price.toLocaleString('es-AR')} ARS`
}

export function ProductGridPreview({ products }: ProductGridPreviewProps) {
  return (
    <section className="px-4 md:px-8 py-16 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="flex items-center justify-between mb-8 border-b border-mid-grey/10 pb-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-mid-grey">
          ★ DROP 01 — WINTER
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-mid-grey">
          {products.length} PIECES
        </span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {products.map((product) => {
          const primaryImage =
            product.product_images.find((img) => img.is_primary) ??
            product.product_images[0]

          return (
            <Link
              key={product.id}
              href={`/shop/${product.slug}`}
              className="group block"
            >
              <div className="relative overflow-hidden aspect-[4/5] bg-[#111111] mb-3">
                {primaryImage ? (
                  isPlaceholder(primaryImage.url) ? (
                    <PlaceholderImage
                      label={getPlaceholderLabel(primaryImage.url)}
                      className="absolute inset-0"
                    />
                  ) : (
                    <Image
                      src={primaryImage.url}
                      alt={primaryImage.alt ?? product.name}
                      fill
                      className="object-cover transition-transform duration-[600ms] ease-brand group-hover:scale-[1.03]"
                    />
                  )
                ) : (
                  <PlaceholderImage label={product.name} className="absolute inset-0" />
                )}

                {product.is_sold_out && (
                  <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                    <div className="absolute w-[200%] py-2 bg-brand-red/90 rotate-[-35deg] flex items-center justify-center">
                      <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone">
                        SOLD OUT
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-1">
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-bone group-hover:text-brand-red transition-colors duration-300 truncate">
                    &ldquo;{product.name}&rdquo;
                  </p>
                  <span className="font-mono text-[9px] text-mid-grey shrink-0">
                    #{product.product_number}
                  </span>
                </div>
                <p className="font-mono text-[10px] text-mid-grey mt-0.5">
                  {formatPrice(product.price_ars)}
                </p>
              </div>
            </Link>
          )
        })}
      </div>

      {/* CTA */}
      <div className="mt-12 flex justify-center">
        <Link
          href="/shop"
          className="font-mono text-xs uppercase tracking-[0.3em] text-bone border border-bone/30 px-10 py-4 hover:border-bone hover:text-brand-red transition-all duration-[400ms] ease-brand"
        >
          VIEW ALL →
        </Link>
      </div>
    </section>
  )
}
