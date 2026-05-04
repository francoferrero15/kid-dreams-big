import Image from 'next/image'

interface StarIconProps {
  size?: number
  className?: string
  animate?: boolean
}

export function StarIcon({ size = 24, className = '', animate = false }: StarIconProps) {
  return (
    <span
      className={`inline-block ${animate ? 'animate-star-pulse' : ''} ${className}`}
      style={{ width: size, height: size }}
    >
      <Image src="/brand/star.svg" alt="★" width={size} height={size} />
    </span>
  )
}
