'use client'
import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback } from 'react'

interface FilterStripProps {
  activeFilter: string
  activeDrop: string
}

type FilterOption = {
  label: string
  value: string
}

const FILTERS: FilterOption[] = [
  { label: 'ALL', value: 'all' },
  { label: 'TOPS', value: 'tops' },
  { label: 'BOTTOMS', value: 'bottoms' },
  { label: 'OUTERWEAR', value: 'outerwear' },
  { label: 'ACCESSORIES', value: 'accessories' },
]

export function FilterStrip({ activeFilter, activeDrop }: FilterStripProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleFilter = useCallback(
    (value: string) => {
      const params = new URLSearchParams(searchParams.toString())
      if (value === 'all') {
        params.delete('category')
      } else {
        params.set('category', value)
      }
      router.push(`/shop?${params.toString()}`)
    },
    [router, searchParams],
  )

  return (
    <div className="flex items-center gap-0 border-y border-mid-grey/10 py-3 mb-8 overflow-x-auto">
      <div className="flex items-center gap-6 md:gap-8 whitespace-nowrap px-0">
        {FILTERS.map((filter, index) => {
          const isActive =
            activeFilter === filter.value ||
            (filter.value === 'all' && (activeFilter === 'all' || !activeFilter))

          return (
            <span key={filter.value} className="flex items-center gap-6 md:gap-8">
              {index > 0 && (
                <span className="font-mono text-[10px] text-mid-grey/30">·</span>
              )}
              <button
                onClick={() => handleFilter(filter.value)}
                className={`font-mono text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                  isActive
                    ? 'text-brand-red underline underline-offset-4'
                    : 'text-mid-grey hover:text-bone'
                }`}
              >
                {filter.label}
              </button>
            </span>
          )
        })}
      </div>
    </div>
  )
}
