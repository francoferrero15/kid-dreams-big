import Link from 'next/link'
import { PlaceholderImage } from '@/components/ui/PlaceholderImage'
import { StarIcon } from '@/components/ui/StarIcon'
import type { Dictionary } from '@/lib/i18n/dictionaries'

interface AboutTeaserProps {
  dict: Dictionary
}

export function AboutTeaser({ dict }: AboutTeaserProps) {
  const t = dict.home.aboutTeaser

  return (
    <section className="px-4 md:px-8 py-20 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-center border-t border-mid-grey/10 pt-16">
        <div className="w-full md:w-2/5 shrink-0">
          <div className="aspect-[3/4] w-full">
            <PlaceholderImage label="RETRATO" className="w-full h-full" />
          </div>
        </div>
        <div className="flex flex-col gap-6 max-w-xl">
          <div className="flex items-center gap-3">
            <StarIcon size={16} />
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-mid-grey">
              {t.eyebrow}
            </span>
          </div>
          <h2
            className="font-display font-black text-bone leading-none"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            {t.headingPlain} <span className="font-display italic">{t.headingItalic}</span>
          </h2>
          <p className="font-body text-sm text-mid-grey leading-relaxed">{t.body}</p>
          <Link
            href="/about"
            className="font-mono text-xs uppercase tracking-[0.3em] text-bone hover:text-brand-red transition-colors duration-300 inline-flex items-center gap-2 w-fit"
          >
            {t.cta}
          </Link>
        </div>
      </div>
    </section>
  )
}
