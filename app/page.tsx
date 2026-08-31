import type { Metadata } from 'next'
import { HeroCollage } from '@/components/home/HeroCollage'
import { CategoryShowcase } from '@/components/home/CategoryShowcase'
import { AboutTeaser } from '@/components/home/AboutTeaser'
import { Marquee } from '@/components/home/Marquee'
import { getPieces } from '@/lib/pieces'
import { CATEGORIES } from '@/lib/categories'
import { getServerLocale } from '@/lib/i18n/server'
import { getDictionary } from '@/lib/i18n/dictionaries'

export const metadata: Metadata = {
  title: 'Kid Dreams Big',
  description: 'Designed for those who refuse to dream small. Portfolio — Buenos Aires.',
}

export default async function HomePage() {
  const dict = getDictionary(getServerLocale())

  const piecesByCategory = await Promise.all(
    CATEGORIES.map((category) => getPieces({ category: category.key })),
  )

  return (
    <>
      <HeroCollage />
      <Marquee />
      <div id="portfolio">
        {CATEGORIES.map((category, i) => (
          <CategoryShowcase key={category.key} category={category} pieces={piecesByCategory[i]} dict={dict} />
        ))}
      </div>
      <AboutTeaser dict={dict} />
    </>
  )
}
