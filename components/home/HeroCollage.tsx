'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { PlaceholderImage } from '@/components/ui/PlaceholderImage'
import { StarIcon } from '@/components/ui/StarIcon'

interface PolaroidDef {
  label: string
  imagePath: string
  className: string
  rotate: number
  slug: string
}

const polaroids: PolaroidDef[] = [
  {
    label: 'PHOTO 01',
    imagePath: '/products/hoodie-stripe.jpg',
    className: 'top-[6%] right-[28%] w-[130px] md:w-[175px] z-[10]',
    rotate: -3,
    slug: 'stripe-zip-hoodie',
  },
  {
    label: 'PHOTO 02',
    imagePath: '/products/tee-champion.jpg',
    className: 'top-[1%] right-[7%] w-[125px] md:w-[165px] z-[20]',
    rotate: 5,
    slug: 'champion-ba-tee',
  },
  {
    label: 'PHOTO 03',
    imagePath: '/products/hoodie-star.jpg',
    className: 'top-[3%] right-[-2%] w-[145px] md:w-[190px] z-[15]',
    rotate: -2,
    slug: 'star-knit-hoodie',
  },
  {
    label: 'PHOTO 04',
    imagePath: '/products/hoodie-wagwan.jpg',
    className: 'top-[32%] right-[0%] w-[135px] md:w-[178px] z-[12]',
    rotate: 4,
    slug: 'wagwan-knit-hoodie',
  },
  {
    label: 'PHOTO 05',
    imagePath: '/products/tee-white.jpg',
    className: 'top-[20%] right-[22%] w-[115px] md:w-[155px] z-[18]',
    rotate: -5,
    slug: 'seoul-dutch-white-ls',
  },
  {
    label: 'PHOTO 06',
    imagePath: '/products/tee-blue.jpg',
    className: 'top-[44%] right-[13%] w-[155px] md:w-[205px] z-[25]',
    rotate: 6,
    slug: 'seoul-dutch-blue-ls',
  },
  {
    label: 'PHOTO 07',
    imagePath: '/products/tee-pink.jpg',
    className: 'bottom-[16%] right-[27%] w-[128px] md:w-[168px] z-[14]',
    rotate: -3,
    slug: 'bailamos-pink-ls',
  },
  {
    label: 'PHOTO 08',
    imagePath: '/products/hoodie-stripe.jpg',
    className: 'bottom-[6%] right-[4%] w-[120px] md:w-[158px] z-[16]',
    rotate: 2,
    slug: 'stripe-zip-hoodie',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

function polaroidVariants(rotate: number) {
  return {
    hidden: { opacity: 0, y: 24, rotate: rotate - 5 },
    visible: {
      opacity: 1,
      y: 0,
      rotate,
      transition: { duration: 0.7, ease: [0.65, 0, 0.35, 1] },
    },
  }
}

function PolaroidFrame({ def }: { def: PolaroidDef }) {
  const [imgError, setImgError] = useState(false)

  return (
    <Link
      href={`/shop/${def.slug}`}
      aria-label={`Ver producto — ${def.label}`}
      className="block border-[10px] md:border-[12px] border-bone shadow-2xl transition-transform duration-[400ms] ease-[cubic-bezier(0.65,0,0.35,1)] hover:scale-[1.05] hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
    >
      <div className="aspect-[3/4] relative overflow-hidden">
        {!imgError ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={def.imagePath}
            alt={def.label}
            className="w-full h-full object-cover object-top"
            onError={() => setImgError(true)}
          />
        ) : (
          <PlaceholderImage label={def.label} className="w-full h-full" />
        )}
      </div>
      <div className="bg-bone h-7 flex items-center justify-center">
        <span className="font-mono text-[7px] text-ink/30 uppercase tracking-widest">
          {def.label}
        </span>
      </div>
    </Link>
  )
}

export function HeroCollage() {
  return (
    <section className="relative w-full h-[100svh] min-h-[600px] overflow-hidden bg-ink">
      {/* Film grain */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
        <div className="grain-overlay" />
      </div>

      {/* Width-capped, centered composition so it stays tight on large/ultrawide screens */}
      <div className="relative h-full w-full max-w-[1700px] mx-auto">

      {/* Polaroids — all clustered right half */}
      <motion.div
        className="absolute inset-0 z-[2] opacity-60 md:opacity-100"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {polaroids.map((p) => (
          <motion.div
            key={p.label}
            className={`absolute ${p.className}`}
            variants={polaroidVariants(p.rotate)}
          >
            <PolaroidFrame def={p} />
          </motion.div>
        ))}
      </motion.div>

      {/* Mobile legibility scrim over the polaroids (desktop keeps text on the clear left half) */}
      <div className="absolute inset-0 z-[2] bg-gradient-to-r from-ink/90 via-ink/45 to-transparent md:hidden pointer-events-none" />

      {/* Manifesto text — full width on mobile, left half on desktop */}
      <motion.div
        className="absolute inset-0 z-[3] flex flex-col justify-center px-6 md:px-14 pointer-events-none w-full md:max-w-[55%]"
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
      >
        <div
          className="text-bone leading-[0.88] whitespace-nowrap [text-shadow:0_2px_24px_rgba(0,0,0,0.65)]"
          style={{ fontSize: 'clamp(2.2rem, 6vw, 7.5rem)' }}
        >
          <div className="font-display font-black uppercase">DESIGNED</div>
          <div className="font-display italic font-black text-brand-red uppercase">FOR THOSE</div>
          <div className="font-display font-black uppercase">WHO REFUSE</div>
          <div className="font-display italic font-black uppercase">TO DREAM</div>
          <div className="font-display font-black uppercase">SMALL.</div>
        </div>
      </motion.div>

      {/* Bottom CTA */}
      <motion.div
        className="absolute bottom-10 left-0 right-0 z-[4] flex justify-center"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
      >
        <Link
          href="/shop?drop=new"
          className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-bone hover:text-brand-red transition-colors duration-[400ms]"
        >
          <span className="animate-blink">★</span>
          <span>VER TODA LA ROPA</span>
          <StarIcon size={14} animate />
        </Link>
      </motion.div>

      </div>
    </section>
  )
}
