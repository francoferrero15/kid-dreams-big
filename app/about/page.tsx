import type { Metadata } from 'next'
import { StarIcon } from '@/components/ui/StarIcon'
import { PlaceholderImage } from '@/components/ui/PlaceholderImage'

export const metadata: Metadata = {
  title: 'About',
  description: 'Kid Dreams Big — an emerging Buenos Aires streetwear brand. Designed for those who refuse to dream small.',
}

const values = [
  {
    number: '01',
    title: 'DREAM BIG',
    description: 'Every garment is an act of belief.',
  },
  {
    number: '02',
    title: 'MADE TO LAST',
    description: 'Quality that outlives the trend cycle.',
  },
  {
    number: '03',
    title: 'ROOTED IN BA',
    description: 'Buenos Aires streets, global vision.',
  },
  {
    number: '04',
    title: 'LIMITED DROPS',
    description: 'Scarcity by design. Not by hype.',
  },
]

export default function AboutPage() {
  return (
    <div className="pt-14 min-h-screen">
      <div className="px-4 md:px-8 py-16 max-w-5xl mx-auto">
        {/* Label */}
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mid-grey mb-12">
          ABOUT
        </p>

        {/* Intro */}
        <div className="mb-20">
          <h1
            className="font-display font-black text-bone leading-none mb-8"
            style={{ fontSize: 'clamp(3rem, 8vw, 8rem)' }}
          >
            KID DREAMS BIG
          </h1>
          <div className="max-w-2xl">
            <p className="font-body text-base text-mid-grey leading-relaxed mb-4">
              Kid Dreams Big started the way all real things start — with a dream and not much else.
              Born in Buenos Aires, the brand grew out of a need for clothing that carried weight beyond
              its fabric: garments that say something, that stand for something.
            </p>
            <p className="font-body text-base text-mid-grey leading-relaxed mb-4">
              From the first hoodie sewn in a small workshop in Palermo to the carefully considered
              pieces of Drop 01, every decision has been made with intention. The red star is not just
              a logo — it is a reminder. Dream big, or don&apos;t bother.
            </p>
            <p className="font-body text-base text-mid-grey leading-relaxed">
              We release in small numbers, take our time, and never compromise on material.
              This is Buenos Aires streetwear — built to last, impossible to ignore.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mb-24 space-y-12">
          {values.map((value) => (
            <div
              key={value.number}
              className="flex flex-col md:flex-row md:items-start gap-4 md:gap-12 border-t border-mid-grey/10 pt-8"
            >
              <div className="flex items-center gap-4 md:w-48 shrink-0">
                <StarIcon size={16} />
                <span
                  className="font-display font-black text-mid-grey/40 leading-none"
                  style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}
                >
                  {value.number}
                </span>
              </div>
              <div>
                <h2
                  className="font-display font-black text-bone leading-none mb-3"
                  style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
                >
                  {value.title}
                </h2>
                <p className="font-body text-sm text-mid-grey leading-relaxed">
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Founder portrait */}
        <div className="mb-24 flex flex-col md:flex-row gap-8 md:gap-16 items-start">
          <div className="w-full max-w-xs">
            <div className="aspect-[3/4] w-full">
              <PlaceholderImage label="FOUNDER" className="w-full h-full" />
            </div>
          </div>
          <div className="flex flex-col justify-end pb-4 max-w-sm">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mid-grey mb-4">
              ★ BUENOS AIRES, AR
            </p>
            <p className="font-display italic font-black text-bone leading-tight" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
              &ldquo;The dream was always bigger than the city.&rdquo;
            </p>
          </div>
        </div>

        {/* End mark */}
        <div className="flex flex-col items-center gap-6 py-8">
          <StarIcon size={48} animate />
          <p className="font-display italic text-bone text-xl md:text-2xl text-center">
            &ldquo;Designed for those who refuse to dream small.&rdquo;
          </p>
        </div>
      </div>
    </div>
  )
}
