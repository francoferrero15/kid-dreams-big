import Image from 'next/image'
import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-ink border-t border-mid-grey/10 py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Star */}
        <div className="flex justify-center mb-8">
          <Image src="/brand/star.svg" alt="★" width={40} height={40} />
        </div>

        {/* Brand statement */}
        <p className="font-display italic text-center text-bone text-xl md:text-3xl mb-12 max-w-xl mx-auto">
          &ldquo;Designed for those who refuse to dream small.&rdquo;
        </p>

        {/* Links */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div className="flex flex-col gap-2">
            <a
              href="https://instagram.com/kiddreamsbig"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-mid-grey hover:text-brand-red transition-colors uppercase tracking-widest"
            >
              ★ @KIDDREAMSBIG
            </a>
            <a
              href="mailto:[EMAIL]"
              className="font-mono text-xs text-mid-grey hover:text-brand-red transition-colors uppercase tracking-widest"
            >
              ★ [EMAIL]
            </a>
            <p className="font-mono text-xs text-mid-grey uppercase tracking-widest">
              ★ BUENOS AIRES, AR
            </p>
          </div>

          <div className="flex flex-col gap-2 md:text-right">
            <nav className="flex gap-4">
              <Link
                href="/shop?drop=new"
                className="font-mono text-[10px] text-mid-grey hover:text-bone transition-colors uppercase tracking-widest"
              >
                New
              </Link>
              <Link
                href="/shop?drop=archive"
                className="font-mono text-[10px] text-mid-grey hover:text-bone transition-colors uppercase tracking-widest"
              >
                Archivo
              </Link>
              <Link
                href="/about"
                className="font-mono text-[10px] text-mid-grey hover:text-bone transition-colors uppercase tracking-widest"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="font-mono text-[10px] text-mid-grey hover:text-bone transition-colors uppercase tracking-widest"
              >
                Contact
              </Link>
            </nav>
            <p className="font-mono text-[10px] text-mid-grey/50 uppercase tracking-widest">
              © 2024 KID DREAMS BIG — ALL RIGHTS RESERVED
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
