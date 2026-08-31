import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPieces } from '@/lib/pieces'
import { CATEGORIES, getCategoryBySlug } from '@/lib/categories'
import { PieceCard } from '@/components/portfolio/PieceCard'
import { getServerLocale } from '@/lib/i18n/server'
import { getDictionary } from '@/lib/i18n/dictionaries'

interface CategoryPageProps {
  params: { category: string }
}

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }))
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const category = getCategoryBySlug(params.category)
  if (!category) return { title: 'Not Found' }
  const dict = getDictionary(getServerLocale())
  const text = dict.categories[category.key]
  return {
    title: text.label,
    description: `${text.label} — Kid Dreams Big. ${text.tagline}`,
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const category = getCategoryBySlug(params.category)
  if (!category) notFound()

  const dict = getDictionary(getServerLocale())
  const text = dict.categories[category.key]
  const pieces = await getPieces({ category: category.key })

  return (
    <div className="pt-14 min-h-screen">
      <div className="px-4 md:px-8 py-12 max-w-7xl mx-auto">
        <div className="mb-10">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-mid-grey">
            ★ {text.tagline}
          </span>
          <h1
            className="font-display font-black text-bone leading-none mt-2"
            style={{ fontSize: 'clamp(3.5rem, 10vw, 9rem)' }}
          >
            {text.label}
          </h1>
        </div>

        {pieces.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-mid-grey">
              {dict.categoryPage.comingSoon}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {pieces.map((piece) => (
              <PieceCard key={piece.id} piece={piece} dict={dict} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
