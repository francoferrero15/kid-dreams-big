import Link from 'next/link'
import Image from 'next/image'
import type { ProductWithImages } from '@/lib/types'
import { PlaceholderImage, isPlaceholder, getPlaceholderLabel } from '@/components/ui/PlaceholderImage'
import { StarIcon } from '@/components/ui/StarIcon'

interface FeaturedDropProps {
  products: ProductWithImages[]
}

function formatPrice(price: number): string {
  return `${price.toLocaleString('es-AR')} ARS`
}

function ProductTile({
  product,
  big = false,
}: {
  product: ProductWithImages
  big?: boolean
}) {
  const primaryImage = product.product_images.find((img) => img.is_primary) ?? product.product_images[0]

  return (
    <Link
      href={`/shop/${product.slug}`}
      className={`group block ${big ? 'col-span-2' : 'col-span-1'}`}
    >
      <div className="relative overflow-hidden">
        {/* Image */}
        <div className={`relative w-full ${big ? 'aspect-[3/4] md:aspect-[4/5]' : 'aspect-[4/5]'} bg-[#111111]`}>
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

          {/* Sold out overlay */}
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

        {/* Info */}
        <div className="pt-3 pb-2">
          <div className="flex items-start justify-between gap-2">
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-bone group-hover:text-brand-red transition-colors duration-300">
              &ldquo;{product.name}&rdquo;
            </p>
            <span className="font-mono text-[10px] text-mid-grey shrink-0">
              #{product.product_number}
            </span>
          </div>
          <p className="font-mono text-[11px] text-mid-grey mt-1">{formatPrice(product.price_ars)}</p>
        </div>
      </div>
    </Link>
  )
}

export function FeaturedDrop({ products }: FeaturedDropProps) {
  const featured = products.filter((p) => p.is_featured).slice(0, 4)

  if (featured.length === 0) return null

  const [first, ...rest] = featured

  return (
    <section className="px-4 md:px-8 py-20 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="flex items-end justify-between mb-10">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <StarIcon size={20} animate />
            <span className="font-mono text-[10px] text-mid-grey uppercase tracking-[0.3em]">
              {featured[0]?.drop_name ?? 'NEW IN'}
            </span>
          </div>
          <h2
            className="font-display font-black text-bone leading-none"
            style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}
          >
            NEW IN
          </h2>
        </div>
        <Link
          href="/shop?drop=new"
          className="font-mono text-[11px] uppercase tracking-[0.2em] text-mid-grey hover:text-bone transition-colors duration-300 hidden md:block"
        >
          VIEW ALL →
        </Link>
      </div>

      {/* Asymmetric grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {first && <ProductTile product={first} big={true} />}
        {rest.map((product) => (
          <ProductTile key={product.id} product={product} />
        ))}
      </div>

      {/* Mobile view all */}
      <div className="mt-8 flex justify-center md:hidden">
        <Link
          href="/shop?drop=new"
          className="font-mono text-[11px] uppercase tracking-[0.2em] text-mid-grey hover:text-bone transition-colors duration-300"
        >
          VIEW ALL →
        </Link>
      </div>
    </section>
  )
}
