'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import type { ProductWithImages } from '@/lib/types'
import { PlaceholderImage, isPlaceholder, getPlaceholderLabel } from '@/components/ui/PlaceholderImage'

interface ProductCardProps {
  product: ProductWithImages
}

function formatPrice(price: number): string {
  return `${price.toLocaleString('es-AR')} ARS`
}

export function ProductCard({ product }: ProductCardProps) {
  const [hovered, setHovered] = useState(false)

  const primaryImage =
    product.product_images.find((img) => img.is_primary) ??
    product.product_images[0]

  const secondaryImage = product.product_images.find((img) => !img.is_primary)

  const activeImage = hovered && secondaryImage ? secondaryImage : primaryImage

  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group block"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative overflow-hidden aspect-[4/5] bg-[#111111] mb-3">
        {/* Primary image */}
        <AnimatePresence initial={false}>
          {activeImage ? (
            isPlaceholder(activeImage.url) ? (
              <motion.div
                key={activeImage.url}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
              >
                <PlaceholderImage
                  label={getPlaceholderLabel(activeImage.url)}
                  className="w-full h-full"
                />
              </motion.div>
            ) : (
              <motion.div
                key={activeImage.url}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
              >
                <Image
                  src={activeImage.url}
                  alt={activeImage.alt ?? product.name}
                  fill
                  className="object-cover"
                />
              </motion.div>
            )
          ) : (
            <PlaceholderImage label={product.name} className="absolute inset-0" />
          )}
        </AnimatePresence>

        {/* Sold out overlay */}
        {product.is_sold_out && (
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden z-10">
            <div className="absolute w-[200%] py-2.5 bg-brand-red/90 rotate-[-35deg] flex items-center justify-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone">
                SOLD OUT
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Product info */}
      <div>
        <div className="flex items-baseline justify-between gap-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-bone group-hover:text-brand-red transition-colors duration-300 truncate">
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
}
