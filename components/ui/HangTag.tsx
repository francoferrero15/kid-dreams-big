interface HangTagProps {
  text: string
  className?: string
}

// Off-White/Virgil Abloh-style quoted swing tag — a small offset label
// pinned to the corner of a piece's photo, e.g. "ONE OF ONE", "HANDMADE".
// Purely a styling device: quotes + rotation + industrial mono caps, no new
// typography or color introduced.
export function HangTag({ text, className = '' }: HangTagProps) {
  return (
    <div
      className={`inline-flex items-center bg-bone text-ink px-3 py-1.5 shadow-lg ${className}`}
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.15em]">
        &ldquo;{text}&rdquo;
      </span>
    </div>
  )
}
