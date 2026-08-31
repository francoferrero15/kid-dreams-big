'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LanguageSwitcher } from './LanguageSwitcher'
import { StarIcon } from './StarIcon'
import { CATEGORIES } from '@/lib/categories'
import type { Dictionary, Locale } from '@/lib/i18n/dictionaries'

interface NavProps {
  locale: Locale
  dict: Dictionary
}

export function Nav({ locale, dict }: NavProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const close = () => setMenuOpen(false)

  return (
    <>
      {/* Compact bar — only the wordmark and the star toggle are ever visible */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-14 bg-ink/80 backdrop-blur-sm border-b border-mid-grey/10 flex items-center px-4 md:px-8">
        <Link href="/" className="flex items-center gap-2" onClick={close}>
          <Image src="/brand/star.svg" alt="★" width={28} height={28} />
          <span className="font-mono text-xs text-bone uppercase tracking-[0.15em]">
            Kid Dreams Big<span className="text-mid-grey">™</span>
          </span>
        </Link>

        <button
          onClick={() => setMenuOpen((v) => !v)}
          className={`ml-auto transition-transform ${menuOpen ? '' : 'animate-star-pulse hover:animate-none'}`}
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          <Image
            src="/brand/star.svg"
            alt="★"
            width={28}
            height={28}
            className={`transition-transform duration-300 ${menuOpen ? 'rotate-45' : ''}`}
          />
        </button>
      </nav>

      {/* Everything else — categories, language, contact, inquiries — lives
          here and only shows up when the star is tapped. */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-ink/60"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.div
              className="fixed top-14 left-0 right-0 z-50 bg-ink border-b border-mid-grey/10 max-h-[calc(100vh-3.5rem)] overflow-y-auto"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.65, 0, 0.35, 1] }}
            >
              <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col md:flex-row md:items-start gap-8 md:gap-16">
                {/* Categories + about + contact */}
                <nav className="flex flex-col gap-4 md:flex-1">
                  {CATEGORIES.map((category) => (
                    <Link
                      key={category.key}
                      href={`/${category.slug}`}
                      onClick={close}
                      className="font-mono text-sm uppercase tracking-[0.15em] text-bone hover:text-brand-red transition-colors"
                    >
                      {dict.categories[category.key].label}
                    </Link>
                  ))}
                  <Link
                    href="/about"
                    onClick={close}
                    className="font-mono text-sm uppercase tracking-[0.15em] text-bone hover:text-brand-red transition-colors"
                  >
                    {dict.nav.about}
                  </Link>
                  <Link
                    href="/contact"
                    onClick={close}
                    className="font-mono text-sm uppercase tracking-[0.15em] text-bone hover:text-brand-red transition-colors"
                  >
                    {dict.nav.contact}
                  </Link>
                </nav>

                {/* Language + quick inquiries */}
                <div className="flex flex-col gap-8 md:w-56 shrink-0">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mid-grey mb-3">
                      Language
                    </p>
                    <LanguageSwitcher locale={locale} />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mid-grey mb-3">
                      {dict.inquiryOverlay.title}
                    </p>
                    <div className="flex flex-col gap-2">
                      <a
                        href="https://wa.me/[WHATSAPP]"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 font-mono text-xs text-bone hover:text-brand-red transition-colors duration-300"
                      >
                        <StarIcon size={10} /> {dict.inquiryOverlay.whatsapp}
                      </a>
                      <a
                        href="https://instagram.com/kiddreamsbig"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 font-mono text-xs text-bone hover:text-brand-red transition-colors duration-300"
                      >
                        <StarIcon size={10} /> {dict.inquiryOverlay.instagram}
                      </a>
                      <a
                        href="mailto:[EMAIL]"
                        className="flex items-center gap-2 font-mono text-xs text-bone hover:text-brand-red transition-colors duration-300"
                      >
                        <StarIcon size={10} /> {dict.inquiryOverlay.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
