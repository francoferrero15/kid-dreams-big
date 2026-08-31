import Link from 'next/link'
import type { CategoryMeta } from '@/lib/categories'
import type { PieceWithImages } from '@/lib/types'
import type { Dictionary } from '@/lib/i18n/dictionaries'
import { StarIcon } from '@/components/ui/StarIcon'
import { PieceCard } from '@/components/portfolio/PieceCard'

interface CategoryShowcaseProps {
  category: CategoryMeta
  pieces: PieceWithImages[]
  dict: Dictionary
}

export function CategoryShowcase({ category, pieces, dict }: CategoryShowcaseProps) {
  if (pieces.length === 0) return null

  const text = dict.categories[category.key]

  return (
    <section className="px-4 md:px-8 py-14 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="flex items-end justify-between mb-8 border-b border-mid-grey/10 pb-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <StarIcon size={20} animate />
            <span className="font-mono text-[10px] text-mid-grey uppercase tracking-[0.3em]">
              {text.tagline}
            </span>
          </div>
          <h2
            className="font-display font-black text-bone leading-none"
            style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
          >
            {text.label}
          </h2>
        </div>
        <Link
          href={`/${category.slug}`}
          className="font-mono text-[11px] uppercase tracking-[0.2em] text-mid-grey hover:text-bone transition-colors duration-300 hidden md:block shrink-0"
        >
          {dict.home.viewAll}
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {pieces.slice(0, 4).map((piece) => (
          <PieceCard key={piece.id} piece={piece} dict={dict} />
        ))}
      </div>

      {/* Mobile view all */}
      <div className="mt-8 flex justify-center md:hidden">
        <Link
          href={`/${category.slug}`}
          className="font-mono text-[11px] uppercase tracking-[0.2em] text-mid-grey hover:text-bone transition-colors duration-300"
        >
          {dict.home.viewAll}
        </Link>
      </div>
    </section>
  )
}
