import { StarIcon } from '@/components/ui/StarIcon'

export function Marquee() {
  const text = 'DESIGNED FOR THOSE WHO REFUSE TO DREAM SMALL'
  const items = Array(8).fill(text)

  return (
    <div className="overflow-hidden border-y border-mid-grey/10 py-4 bg-ink">
      <div className="flex animate-marquee whitespace-nowrap">
        {items.map((t, i) => (
          <span key={i} className="flex items-center">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-mid-grey px-8">
              {t}
            </span>
            <StarIcon size={16} className="opacity-60" />
          </span>
        ))}
      </div>
    </div>
  )
}
