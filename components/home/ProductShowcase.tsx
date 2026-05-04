'use client'
import { useState } from 'react'
import Link from 'next/link'
import { PlaceholderImage } from '@/components/ui/PlaceholderImage'

interface ShowcaseProduct {
  imagePath: string
  placeholderLabel: string
  label: string
  number: string
  price: string
  slug: string
  align: 'left' | 'right'
}

const LEFT: ShowcaseProduct = {
  imagePath: '/products/tee-white.jpg',
  placeholderLabel: 'PRODUCT 001 · FRONT',
  label: 'SEOUL DUTCH WHITE LS',
  number: '001',
  price: '49.000 ARS',
  slug: 'seoul-dutch-white-ls',
  align: 'left',
}

const RIGHT: ShowcaseProduct = {
  imagePath: '/products/tee-blue.jpg',
  placeholderLabel: 'PRODUCT 002 · FRONT',
  label: 'SEOUL DUTCH BLUE LS',
  number: '002',
  price: '49.000 ARS',
  slug: 'seoul-dutch-blue-ls',
  align: 'right',
}

function ShowcaseColumn({ product }: { product: ShowcaseProduct }) {
  const [imgError, setImgError] = useState(false)
  const isRight = product.align === 'right'

  return (
    <Link
      href={`/shop/${product.slug}`}
      className="relative flex-1 group overflow-hidden block"
    >
      {/* Product image */}
      <div className="absolute inset-0">
        {!imgError ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={product.imagePath}
            alt={product.label}
            className="w-full h-full object-cover object-top transition-transform duration-[800ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-[1.03]"
            onError={() => setImgError(true)}
          />
        ) : (
          <PlaceholderImage
            label={product.placeholderLabel}
            className="w-full h-full"
          />
        )}
      </div>

      {/* Gradient at bottom for readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />

      {/* Product info */}
      <div
        className={`absolute bottom-8 ${isRight ? 'right-6 text-right' : 'left-6'} z-10`}
      >
        <p className="font-mono text-[9px] text-mid-grey uppercase tracking-[0.25em] mb-1">
          PRODUCT {product.number}
        </p>
        <p className="font-mono text-sm md:text-base text-bone uppercase tracking-[0.1em] leading-tight">
          &ldquo;{product.label}&rdquo;
        </p>
        <p className="font-mono text-[11px] text-brand-red mt-1.5 tracking-wider">
          {product.price}
        </p>
      </div>
    </Link>
  )
}

export function ProductShowcase() {
  return (
    <section id="showcase" className="relative h-screen bg-ink overflow-hidden flex">
      {/* Left column */}
      <ShowcaseColumn product={LEFT} />

      {/* Center divider */}
      <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center pointer-events-none">
        <div className="w-px flex-1 bg-mid-grey/20" />
        <div className="py-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/star.svg" alt="★" className="w-5 h-5 opacity-60" />
        </div>
        <div className="w-px flex-1 bg-mid-grey/20" />
      </div>

      {/* Right column */}
      <ShowcaseColumn product={RIGHT} />

      {/* Top label */}
      <div className="absolute top-8 left-0 right-0 z-10 flex justify-center pointer-events-none">
        <p className="font-mono text-[10px] text-mid-grey uppercase tracking-[0.35em]">
          ★ DROP 01 — WINTER ★
        </p>
      </div>

      {/* Bottom CTA */}
      <div className="absolute bottom-8 left-0 right-0 z-10 flex justify-center">
        <Link
          href="/shop?drop=new"
          className="font-mono text-[11px] text-bone hover:text-brand-red transition-colors duration-[400ms] uppercase tracking-[0.25em]"
        >
          VIEW ALL →
        </Link>
      </div>
    </section>
  )
}
