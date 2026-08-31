import type { Metadata } from 'next'
import { Playfair_Display, JetBrains_Mono, Inter } from 'next/font/google'
import './globals.css'
import { Nav } from '@/components/ui/Nav'
import { Footer } from '@/components/ui/Footer'
import { getServerLocale } from '@/lib/i18n/server'
import { getDictionary } from '@/lib/i18n/dictionaries'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['900'],
  style: ['normal', 'italic'],
  variable: '--font-display',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-body',
})

export const metadata: Metadata = {
  title: { default: 'Kid Dreams Big', template: '%s — Kid Dreams Big' },
  description: 'Designed for those who refuse to dream small.',
  openGraph: {
    title: 'Kid Dreams Big',
    description: 'Designed for those who refuse to dream small.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = getServerLocale()
  const dict = getDictionary(locale)

  return (
    <html
      lang={locale}
      className={`${playfair.variable} ${jetbrainsMono.variable} ${inter.variable}`}
    >
      <body>
        <Nav locale={locale} dict={dict} />
        <main>{children}</main>
        <Footer dict={dict} />
      </body>
    </html>
  )
}
