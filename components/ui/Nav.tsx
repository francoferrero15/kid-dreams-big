'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { InquiryOverlay } from './InquiryOverlay'

export function Nav() {
  const [overlayOpen, setOverlayOpen] = useState(false)

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 h-14 bg-ink/80 backdrop-blur-sm border-b border-mid-grey/10 flex items-center px-4 md:px-8">
        {/* Left: Logo + wordmark */}
        <Link href="/" className="flex items-center gap-2 mr-8">
          <Image src="/brand/star.svg" alt="★" width={28} height={28} />
          <span className="font-mono text-xs text-bone uppercase tracking-[0.15em] hidden sm:block">
            Kid Dreams Big
          </span>
        </Link>

        {/* Center-left nav links */}
        <div className="flex items-center gap-6">
          <Link
            href="/shop?drop=new"
            className="font-mono text-[11px] uppercase tracking-[0.15em] text-brand-red hover:opacity-70 transition-opacity flex items-center gap-1"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse" />
            NEW
          </Link>
          <Link
            href="/shop?drop=archive"
            className="font-mono text-[11px] uppercase tracking-[0.15em] text-bone hover:text-mid-grey transition-colors"
          >
            ARCHIVO
          </Link>
          <Link
            href="/about"
            className="font-mono text-[11px] uppercase tracking-[0.15em] text-bone hover:text-mid-grey transition-colors hidden md:block"
          >
            ABOUT
          </Link>
        </div>

        {/* Right: star inquiry button */}
        <div className="ml-auto">
          <button
            onClick={() => setOverlayOpen(!overlayOpen)}
            className="animate-star-pulse hover:animate-none transition-transform"
            aria-label="Open inquiries"
          >
            <Image src="/brand/star.svg" alt="★" width={28} height={28} />
          </button>
        </div>
      </nav>

      <InquiryOverlay isOpen={overlayOpen} onClose={() => setOverlayOpen(false)} />
    </>
  )
}
