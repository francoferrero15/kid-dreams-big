import { PlaceholderImage } from '@/components/ui/PlaceholderImage'

export function EditorialStrip() {
  return (
    <section className="px-4 md:px-8 py-16 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row gap-3 md:gap-4">
        {/* Left block */}
        <div className="relative flex-1 overflow-hidden group">
          <div className="aspect-video w-full">
            <PlaceholderImage label="EDITORIAL 01" className="w-full h-full" />
          </div>
          <div className="absolute inset-0 flex items-end p-6 pointer-events-none">
            <p
              className="font-display italic font-black text-bone leading-none opacity-80"
              style={{ fontSize: 'clamp(2rem, 5vw, 5rem)' }}
            >
              KID
              <br />
              DREAMS
              <br />
              BIG.
            </p>
          </div>
        </div>

        {/* Right block */}
        <div className="relative flex-1 overflow-hidden group">
          <div className="aspect-video w-full">
            <PlaceholderImage label="EDITORIAL 02" className="w-full h-full" />
          </div>
          <div className="absolute inset-0 flex items-end p-6 pointer-events-none">
            <p
              className="font-display font-black text-bone leading-none opacity-80"
              style={{ fontSize: 'clamp(2rem, 5vw, 5rem)' }}
            >
              DROP
              <br />
              01 —
              <br />
              WINTER
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
