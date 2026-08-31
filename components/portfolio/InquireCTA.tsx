'use client'
import type { Dictionary } from '@/lib/i18n/dictionaries'

interface InquireCTAProps {
  pieceName: string
  pieceNumber: string
  isSold: boolean
  dict: Dictionary
}

export function InquireCTA({ pieceName, pieceNumber, isSold, dict }: InquireCTAProps) {
  const whatsappUrl = `https://wa.me/[WHATSAPP]?text=${encodeURIComponent(
    `Hola, me interesa "${pieceName}" — PIEZA ${pieceNumber}`,
  )}`

  if (isSold) {
    return (
      <div className="border border-mid-grey/30 px-8 py-4 font-mono text-sm text-mid-grey uppercase tracking-widest text-center">
        {dict.piece.sold}
      </div>
    )
  }

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center gap-3 border border-bone px-8 py-4 font-mono text-sm text-bone uppercase tracking-widest hover:bg-bone hover:text-ink transition-all duration-[400ms] ease-brand"
    >
      <img src="/brand/star.svg" alt="" className="w-4 h-4" />
      {dict.piece.inquire}
    </a>
  )
}
