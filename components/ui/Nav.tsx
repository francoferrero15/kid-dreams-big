'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { InquiryOverlay } from './InquiryOverlay'
import { LanguageSwitcher } from './LanguageSwitcher'
import { CATEGORIES } from '@/lib/categories'
import type { Dictionary, Locale } from '@/lib/i18n/dictionaries'

interface NavProps {
  locale: Locale
  dict: Dictionary
}

export function Nav({ locale, dict }: NavProps) {
  const [overlayOpen, setOverlayOpen] = useState(false)

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 h-14 bg-ink/80 backdrop-blur-sm border-b border-mid-grey/10 flex items-center px-4 md:px-8">
        {/* Left: Logo + wordmark */}
        <Link href="/" className="flex items-center gap-2 mr-4 md:mr-8 shrink-0">
          <Image src="/brand/star.svg" alt="★" width={28} height={28} />
          <span className="font-mono text-xs text-bone uppercase tracking-[0.15em] hidden sm:block">
            Kid Dreams Big<span className="text-mid-grey">™</span>
          </span>
        </Link>

        {/* Center-left nav links — shrinks and scrolls internally before it ever
            overlaps the language switcher / contact / star on the right */}
        <div className="flex items-center gap-4 overflow-x-auto min-w-0 scrollbar-none">
          {CATEGORIES.map((category) => (
            <Link
              key={category.key}
              href={`/${category.slug}`}
              className="font-mono text-[11px] uppercase tracking-[0.15em] text-bone hover:text-brand-red transition-colors whitespace-nowrap"
            >
              {dict.categories[category.key].label}
            </Link>
          ))}
          <Link
            href="/about"
            className="font-mono text-[11px] uppercase tracking-[0.15em] text-bone hover:text-mid-grey transition-colors whitespace-nowrap hidden md:block"
          >
            {dict.nav.about}
          </Link>
        </div>

        {/* Right: language + contact + star inquiry button */}
        <div className="ml-auto pl-4 flex items-center gap-4 shrink-0">
          <LanguageSwitcher locale={locale} />
          <Link
            href="/contact"
            className="font-mono text-[11px] uppercase tracking-[0.15em] text-bone hover:text-brand-red transition-colors hidden sm:block"
          >
            {dict.nav.contact}
          </Link>
          <button
            onClick={() => setOverlayOpen(!overlayOpen)}
            className="animate-star-pulse hover:animate-none transition-transform"
            aria-label="Open inquiries"
          >
            <Image src="/brand/star.svg" alt="★" width={28} height={28} />
          </button>
        </div>
      </nav>

      <InquiryOverlay isOpen={overlayOpen} onClose={() => setOverlayOpen(false)} dict={dict} />
    </>
  )
}
