'use client'
import type { Dictionary } from '@/lib/i18n/dictionaries'

interface InquireCTAProps {
  pieceName: string
  pieceNumber: string
  dict: Dictionary
}

export function InquireCTA({ pieceName, pieceNumber, dict }: InquireCTAProps) {
  const whatsappUrl = `https://wa.me/[WHATSAPP]?text=${encodeURIComponent(
    `Hola, me interesa "${pieceName}" — PIEZA ${pieceNumber}`,
  )}`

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
