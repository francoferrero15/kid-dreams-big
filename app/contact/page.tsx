import type { Metadata } from 'next'
import { getServerLocale } from '@/lib/i18n/server'
import { getDictionary } from '@/lib/i18n/dictionaries'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Kid Dreams Big — consultas sobre piezas del portfolio y colaboraciones.',
}

export default function ContactPage() {
  const dict = getDictionary(getServerLocale())
  const t = dict.contact

  return (
    <div className="pt-14 min-h-screen">
      <div className="px-4 md:px-8 py-16 max-w-4xl mx-auto">
        {/* Label */}
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mid-grey mb-12">
          {t.title}
        </p>

        {/* Subheading */}
        <p className="font-mono text-xs text-mid-grey mb-16 uppercase tracking-[0.2em]">
          {t.subtitle}
        </p>

        {/* Contact links */}
        <div className="flex flex-col gap-4">
          <a
            href="https://wa.me/[WHATSAPP]"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 text-bone hover:text-brand-red transition-colors duration-[400ms] ease-brand"
          >
            <img
              src="/brand/star.svg"
              alt="★"
              className="w-6 h-6 shrink-0 group-hover:scale-110 transition-transform duration-300"
            />
            <span
              className="font-display italic font-black leading-none"
              style={{ fontSize: 'clamp(2rem, 5vw, 5rem)' }}
            >
              {t.whatsapp}
            </span>
          </a>

          <a
            href="https://instagram.com/kiddreamsbig"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 text-bone hover:text-brand-red transition-colors duration-[400ms] ease-brand"
          >
            <img
              src="/brand/star.svg"
              alt="★"
              className="w-6 h-6 shrink-0 group-hover:scale-110 transition-transform duration-300"
            />
            <span
              className="font-display italic font-black leading-none"
              style={{ fontSize: 'clamp(2rem, 5vw, 5rem)' }}
            >
              {t.instagram}
            </span>
          </a>

          <a
            href="mailto:[EMAIL]"
            className="group flex items-center gap-4 text-bone hover:text-brand-red transition-colors duration-[400ms] ease-brand"
          >
            <img
              src="/brand/star.svg"
              alt="★"
              className="w-6 h-6 shrink-0 group-hover:scale-110 transition-transform duration-300"
            />
            <span
              className="font-display italic font-black leading-none"
              style={{ fontSize: 'clamp(2rem, 5vw, 5rem)' }}
            >
              {t.email}
            </span>
          </a>
        </div>

        {/* Footer note */}
        <div className="mt-24 border-t border-mid-grey/10 pt-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mid-grey/50">
            {t.footerNote}
          </p>
        </div>
      </div>
    </div>
  )
}
