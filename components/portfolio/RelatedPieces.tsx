'use client'
import type { PieceWithImages } from '@/lib/types'
import type { Dictionary } from '@/lib/i18n/dictionaries'
import { PieceCard } from './PieceCard'

interface RelatedPiecesProps {
  pieces: PieceWithImages[]
  dict: Dictionary
}

export function RelatedPieces({ pieces, dict }: RelatedPiecesProps) {
  if (pieces.length === 0) return null

  return (
    <section className="border-t border-mid-grey/10 pt-16 mt-16">
      <div className="flex items-center gap-3 mb-8">
        <img src="/brand/star.svg" alt="★" className="w-4 h-4" />
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-mid-grey">
          {dict.piece.moreFromSeries}
        </span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {pieces.map((piece) => (
          <PieceCard key={piece.id} piece={piece} dict={dict} />
        ))}
      </div>
    </section>
  )
}
