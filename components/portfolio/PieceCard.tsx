import Link from 'next/link'
import Image from 'next/image'
import type { PieceWithImages } from '@/lib/types'
import { getCategoryByKey } from '@/lib/categories'
import { PlaceholderImage, isPlaceholder, getPlaceholderLabel } from '@/components/ui/PlaceholderImage'

interface PieceCardProps {
  piece: PieceWithImages
}

export function PieceCard({ piece }: PieceCardProps) {
  const primaryImage =
    piece.piece_images.find((img) => img.is_primary) ?? piece.piece_images[0]

  return (
    <Link
      href={`/${getCategoryByKey(piece.category).slug}/${piece.slug}`}
      className="block"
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
              alt={primaryImage.alt ?? piece.name}
              fill
              className="object-cover"
            />
          )
        ) : (
          <PlaceholderImage label={piece.name} className="absolute inset-0" />
        )}
      </div>

      {/* Piece info */}
      <div>
        <div className="flex items-baseline justify-between gap-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-bone truncate">
            &ldquo;{piece.name}&rdquo;
          </p>
          <span className="font-mono text-[9px] text-mid-grey shrink-0">
            #{piece.piece_number}
          </span>
        </div>
        {piece.year && (
          <p className="font-mono text-[10px] text-mid-grey mt-0.5">{piece.year}</p>
        )}
      </div>
    </Link>
  )
}
