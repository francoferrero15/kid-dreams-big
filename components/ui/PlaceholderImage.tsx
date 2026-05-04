interface PlaceholderImageProps {
  label?: string
  className?: string
}

export function PlaceholderImage({ label = 'PHOTO', className = '' }: PlaceholderImageProps) {
  return (
    <div className={`bg-[#111111] flex items-center justify-center ${className}`}>
      <span className="font-mono text-mid-grey/50 text-[10px] uppercase tracking-[0.2em] text-center px-4 select-none">
        {label}
      </span>
    </div>
  )
}

export function isPlaceholder(url: string): boolean {
  return !url || url.startsWith('placeholder:')
}

export function getPlaceholderLabel(url: string): string {
  return url.startsWith('placeholder:') ? url.replace('placeholder:', '') : 'PHOTO'
}
