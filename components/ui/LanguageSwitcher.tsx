'use client'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { LOCALES, LOCALE_COOKIE, type Locale } from '@/lib/i18n/dictionaries'

interface LanguageSwitcherProps {
  locale: Locale
}

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  function switchTo(next: Locale) {
    if (next === locale) return
    // One year, site-wide — read back by getServerLocale() on every request.
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`
    startTransition(() => router.refresh())
  }

  return (
    <div
      className={`flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] ${isPending ? 'opacity-50' : ''}`}
      aria-label="Language"
    >
      {LOCALES.map((code, i) => (
        <span key={code} className="flex items-center gap-2">
          {i > 0 && <span className="text-mid-grey/40">/</span>}
          <button
            onClick={() => switchTo(code)}
            aria-current={code === locale}
            className={
              code === locale
                ? 'text-brand-red'
                : 'text-mid-grey hover:text-bone transition-colors'
            }
          >
            {code.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  )
}
