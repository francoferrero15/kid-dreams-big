import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProductBySlug, getRelatedProducts } from '@/lib/products'
import { ProductGallery } from '@/components/shop/ProductGallery'
import { RelatedProducts } from '@/components/shop/RelatedProducts'
import { InquireCTA } from '@/components/shop/InquireCTA'

interface ProductPageProps {
  params: { slug: string }
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await getProductBySlug(params.slug)
  if (!product) return { title: 'Not Found' }
  return {
    title: product.name,
    description: product.description ?? `${product.name} — Kid Dreams Big`,
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProductBySlug(params.slug)
  if (!product) notFound()

  const related = await getRelatedProducts(product.category, product.slug, 3)

  return (
    <div className="pt-14 min-h-screen">
      <div className="px-4 md:px-8 py-12 max-w-7xl mx-auto">
        {/* Back to shop */}
        <Link
          href="/shop?drop=new"
          className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-mid-grey hover:text-brand-red transition-colors duration-[400ms] mb-6"
        >
          <span>←</span>
          <span>VOLVER A TODA LA ROPA</span>
        </Link>

        {/* Breadcrumb */}
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mid-grey mb-8">
          <span>★ {product.drop_name ?? 'NEW IN'}</span>
          <span className="mx-2">·</span>
          <span>{product.category.toUpperCase()}</span>
        </p>

        {/* Main layout */}
        <div className="md:grid md:grid-cols-2 md:gap-12 lg:gap-20">
          {/* Left: Gallery */}
          <div>
            <ProductGallery
              images={product.product_images}
              productName={product.name}
            />
          </div>

          {/* Right: Product info */}
          <div className="mt-8 md:mt-0 flex flex-col gap-6">
            {/* Product number */}
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mid-grey">
              PRODUCT {product.product_number}
            </p>

            {/* Product name */}
            <h1
              className="font-display font-black text-bone leading-none"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
            >
              &ldquo;{product.name}&rdquo;
            </h1>

            {/* Price */}
            <p className="font-mono text-2xl text-bone">
              {product.price_ars.toLocaleString('es-AR')} ARS
            </p>

            {/* Description */}
            {product.description && (
              <p className="font-body text-sm text-mid-grey leading-relaxed">
                {product.description}
              </p>
            )}

            {/* Materials */}
            {product.materials && (
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mid-grey mb-2">
                  MATERIALES
                </p>
                <p className="font-mono text-xs text-bone">{product.materials}</p>
              </div>
            )}

            {/* Sizes */}
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mid-grey mb-3">
                TALLES
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <span
                    key={size}
                    className={`border px-4 py-2 font-mono text-xs uppercase tracking-widest transition-colors duration-300 ${
                      product.is_sold_out
                        ? 'border-mid-grey/20 text-mid-grey/40 line-through'
                        : 'border-mid-grey/40 text-bone hover:border-bone'
                    }`}
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="pt-2">
              <InquireCTA
                productName={product.name}
                productNumber={product.product_number}
                isSoldOut={product.is_sold_out}
              />
            </div>

            {/* Drop info */}
            <div className="border-t border-mid-grey/10 pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mid-grey/50">
                {product.drop_status === 'archive' ? '★ ARCHIVO PIECE' : '★ DROP 01 — WINTER 2024'}
              </p>
            </div>
          </div>
        </div>

        {/* Related products */}
        <RelatedProducts products={related} />
      </div>
    </div>
  )
}
