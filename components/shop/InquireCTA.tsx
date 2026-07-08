'use client'
import { StarIcon } from '@/components/ui/StarIcon'

interface InquireCTAProps {
  productName: string
  productNumber: string
  isSoldOut: boolean
}

export function InquireCTA({ productName, productNumber, isSoldOut }: InquireCTAProps) {
  const whatsappUrl = `https://wa.me/[WHATSAPP]?text=${encodeURIComponent(
    `Hola, me interesa "${productName}" — PRODUCT ${productNumber}`,
  )}`

  if (isSoldOut) {
    return (
      <div className="border border-mid-grey/30 px-8 py-4 font-mono text-sm text-mid-grey uppercase tracking-widest text-center">
        AGOTADO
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
      <StarIcon size={16} />
      INQUIRE
    </a>
  )
}
