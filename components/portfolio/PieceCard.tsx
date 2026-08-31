import Link from 'next/link'
import Image from 'next/image'
import type { PieceWithImages } from '@/lib/types'
import { isSold } from '@/lib/pieces'
import { getCategoryByKey } from '@/lib/categories'
import { PlaceholderImage, isPlaceholder, getPlaceholderLabel } from '@/components/ui/PlaceholderImage'
import type { Dictionary } from '@/lib/i18n/dictionaries'

interface PieceCardProps {
  piece: PieceWithImages
  dict: Dictionary
}

export function PieceCard({ piece, dict }: PieceCardProps) {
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

        {/* Sold overlay */}
        {isSold(piece) && (
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden z-10">
            <div className="absolute w-[200%] py-2.5 bg-brand-red/90 rotate-[-35deg] flex items-center justify-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone">
                {dict.piece.soldBadge}
              </span>
            </div>
          </div>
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
