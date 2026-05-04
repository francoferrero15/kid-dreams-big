'use client'
import { useState } from 'react'
import Image from 'next/image'
import type { ProductImage } from '@/lib/types'
import { PlaceholderImage, isPlaceholder, getPlaceholderLabel } from '@/components/ui/PlaceholderImage'

interface ProductGalleryProps {
  images: ProductImage[]
  productName: string
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const primaryImage = images.find((img) => img.is_primary) ?? images[0]
  const [activeImage, setActiveImage] = useState<ProductImage | undefined>(primaryImage)

  const sorted = [...images].sort((a, b) => a.display_order - b.display_order)

  return (
    <div className="md:sticky md:top-24">
      {/* Primary image */}
      <div className="relative w-full aspect-[4/5] bg-[#111111] mb-3 overflow-hidden">
        {activeImage ? (
          isPlaceholder(activeImage.url) ? (
            <PlaceholderImage
              label={getPlaceholderLabel(activeImage.url)}
              className="absolute inset-0"
            />
          ) : (
            <Image
              src={activeImage.url}
              alt={activeImage.alt ?? productName}
              fill
              className="object-cover"
              priority
            />
          )
        ) : (
          <PlaceholderImage label={productName} className="absolute inset-0" />
        )}
      </div>

      {/* Thumbnails */}
      {sorted.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {sorted.map((img) => {
            const isActive = activeImage?.id === img.id
            return (
              <button
                key={img.id}
                onClick={() => setActiveImage(img)}
                className={`relative shrink-0 w-16 h-20 md:w-20 md:h-24 bg-[#111111] overflow-hidden transition-all duration-300 ${
                  isActive
                    ? 'ring-1 ring-bone opacity-100'
                    : 'opacity-50 hover:opacity-80 ring-1 ring-transparent'
                }`}
              >
                {isPlaceholder(img.url) ? (
                  <PlaceholderImage
                    label={getPlaceholderLabel(img.url)}
                    className="absolute inset-0"
                  />
                ) : (
                  <Image
                    src={img.url}
                    alt={img.alt ?? productName}
                    fill
                    className="object-cover"
                  />
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
