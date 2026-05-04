import type { Metadata } from 'next'
import { HeroCollage } from '@/components/home/HeroCollage'
import { ProductShowcase } from '@/components/home/ProductShowcase'

export const metadata: Metadata = {
  title: 'Kid Dreams Big',
  description: 'Designed for those who refuse to dream small. Buenos Aires streetwear — DROP 01 now available.',
}

export default function HomePage() {
  return (
    <>
      <HeroCollage />
      <ProductShowcase />
    </>
  )
}
