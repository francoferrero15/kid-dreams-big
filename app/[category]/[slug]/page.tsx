import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPieceBySlug, getRelatedPieces } from '@/lib/pieces'
import { getCategoryBySlug } from '@/lib/categories'
import { PieceGallery } from '@/components/portfolio/PieceGallery'
import { RelatedPieces } from '@/components/portfolio/RelatedPieces'
import { InquireCTA } from '@/components/portfolio/InquireCTA'
import { HangTag } from '@/components/ui/HangTag'
import { getServerLocale } from '@/lib/i18n/server'
import { getDictionary } from '@/lib/i18n/dictionaries'

interface PiecePageProps {
  params: { category: string; slug: string }
}

export async function generateMetadata({ params }: PiecePageProps): Promise<Metadata> {
  const piece = await getPieceBySlug(params.slug)
  if (!piece) return { title: 'Not Found' }
  return {
    title: piece.name,
    description: piece.description ?? `${piece.name} — Kid Dreams Big`,
  }
}

export default async function PiecePage({ params }: PiecePageProps) {
  const category = getCategoryBySlug(params.category)
  const piece = await getPieceBySlug(params.slug)

  if (!category || !piece || piece.category !== category.key) notFound()

  const dict = getDictionary(getServerLocale())
  const text = dict.categories[category.key]
  const related = await getRelatedPieces(piece.category, piece.slug, 3)

  return (
    <div className="pt-14 min-h-screen">
      <div className="px-4 md:px-8 py-12 max-w-7xl mx-auto">
        {/* Back to category */}
        <Link
          href={`/${category.slug}`}
          className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-mid-grey hover:text-brand-red transition-colors duration-[400ms] mb-6"
        >
          <span>←</span>
          <span>{dict.piece.backTo} {text.label}</span>
        </Link>

        {/* Breadcrumb */}
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mid-grey mb-8">
          <span>★ {text.label}</span>
          {piece.year && (
            <>
              <span className="mx-2">·</span>
              <span>{piece.year}</span>
            </>
          )}
        </p>

        {/* Main layout */}
        <div className="md:grid md:grid-cols-2 md:gap-12 lg:gap-20">
          {/* Left: Gallery */}
          <div className="relative">
            <HangTag
              text={text.tag}
              className="absolute -top-3 -right-3 z-10 -rotate-6"
            />
            <PieceGallery images={piece.piece_images} pieceName={piece.name} />
          </div>

          {/* Right: Piece info */}
          <div className="mt-8 md:mt-0 flex flex-col gap-6">
            {/* Piece number */}
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mid-grey">
              {dict.piece.pieceLabel} {piece.piece_number}
            </p>

            {/* Piece name */}
            <h1
              className="font-display font-black text-bone leading-none"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
            >
              &ldquo;{piece.name}&rdquo;
            </h1>

            {/* Description */}
            {piece.description && (
              <p className="font-body text-sm text-mid-grey leading-relaxed">
                {piece.description}
              </p>
            )}

            {/* Medium */}
            {piece.medium && (
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mid-grey mb-2">
                  {dict.piece.materialsLabel}
                </p>
                <p className="font-mono text-xs text-bone">{piece.medium}</p>
              </div>
            )}

            {/* Inquire */}
            <div className="pt-2">
              <InquireCTA
                pieceName={piece.name}
                pieceNumber={piece.piece_number}
                dict={dict}
              />
            </div>
          </div>
        </div>

        {/* Related pieces */}
        <RelatedPieces pieces={related} dict={dict} />
      </div>
    </div>
  )
}
