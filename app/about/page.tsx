import type { Metadata } from 'next'
import { StarIcon } from '@/components/ui/StarIcon'
import { PlaceholderImage } from '@/components/ui/PlaceholderImage'
import { getServerLocale } from '@/lib/i18n/server'
import { getDictionary } from '@/lib/i18n/dictionaries'

export const metadata: Metadata = {
  title: 'About',
  description: 'Kid Dreams Big — portfolio de Buenos Aires: ropa diseñada, ropa tratada, cuadros, joyería y objetos.',
}

export default function AboutPage() {
  const dict = getDictionary(getServerLocale())
  const t = dict.about

  return (
    <div className="pt-14 min-h-screen">
      <div className="px-4 md:px-8 py-16 max-w-5xl mx-auto">
        {/* Label */}
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mid-grey mb-12">
          {t.eyebrow}
        </p>

        {/* Intro */}
        <div className="mb-20">
          <h1
            className="font-display font-black text-bone leading-none mb-8"
            style={{ fontSize: 'clamp(3rem, 8vw, 8rem)' }}
          >
            KID DREAMS BIG
            <span
              className="align-super font-mono ml-1 text-mid-grey"
              style={{ fontSize: '0.15em' }}
            >
              ™
            </span>
          </h1>
          <div className="max-w-2xl">
            {t.intro.map((paragraph, i) => (
              <p key={i} className="font-body text-base text-mid-grey leading-relaxed mb-4 last:mb-0">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Disciplines */}
        <div className="mb-24 space-y-12">
          {t.disciplines.map((item) => (
            <div
              key={item.number}
              className="flex flex-col md:flex-row md:items-start gap-4 md:gap-12 border-t border-mid-grey/10 pt-8"
            >
              <div className="flex items-center gap-4 md:w-48 shrink-0">
                <StarIcon size={16} />
                <span
                  className="font-display font-black text-mid-grey/40 leading-none"
                  style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}
                >
                  {item.number}
                </span>
              </div>
              <div>
                <h2
                  className="font-display font-black text-bone leading-none mb-3"
                  style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
                >
                  {item.title}
                </h2>
                <p className="font-body text-sm text-mid-grey leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Portrait */}
        <div className="mb-24 flex flex-col md:flex-row gap-8 md:gap-16 items-start">
          <div className="w-full max-w-xs">
            <div className="aspect-[3/4] w-full">
              <PlaceholderImage label="RETRATO" className="w-full h-full" />
            </div>
          </div>
          <div className="flex flex-col justify-end pb-4 max-w-sm">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mid-grey mb-4">
              {t.locationLabel}
            </p>
            <p className="font-display italic font-black text-bone leading-tight" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
              {t.quote}
            </p>
          </div>
        </div>

        {/* End mark */}
        <div className="flex flex-col items-center gap-6 py-8">
          <StarIcon size={48} animate />
          <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-mid-grey/50">
            &ldquo;{t.manifestoLabel}&rdquo;
          </p>
          <p className="font-display italic text-bone text-xl md:text-2xl text-center">
            &ldquo;Designed for those who refuse to dream small.&rdquo;
          </p>
        </div>
      </div>
    </div>
  )
}
