import { cookies } from 'next/headers'
import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale, type Locale } from './dictionaries'

// Server Components only (uses next/headers). Reads the locale the visitor
// picked via <LanguageSwitcher>, falling back to the default when the cookie
// isn't set yet (first visit) or holds something unexpected.
export function getServerLocale(): Locale {
  const value = cookies().get(LOCALE_COOKIE)?.value
  return isLocale(value) ? value : DEFAULT_LOCALE
}
