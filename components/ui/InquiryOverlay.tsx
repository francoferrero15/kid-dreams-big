'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { StarIcon } from './StarIcon'

interface InquiryOverlayProps {
  isOpen: boolean
  onClose: () => void
}

export function InquiryOverlay({ isOpen, onClose }: InquiryOverlayProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-40"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            className="fixed top-16 right-4 z-50 bg-ink border border-mid-grey/30 p-6 min-w-[240px]"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.65, 0, 0.35, 1] }}
          >
            <p className="font-mono text-mid-grey text-[10px] uppercase tracking-[0.2em] mb-4">
              ★ INQUIRIES
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="https://wa.me/[WHATSAPP]"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-xs text-bone hover:text-brand-red transition-colors duration-300"
              >
                <StarIcon size={10} /> WHATSAPP
              </a>
              <a
                href="https://instagram.com/kiddreamsbig"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-xs text-bone hover:text-brand-red transition-colors duration-300"
              >
                <StarIcon size={10} /> INSTAGRAM
              </a>
              <a
                href="mailto:[EMAIL]"
                className="flex items-center gap-2 font-mono text-xs text-bone hover:text-brand-red transition-colors duration-300"
              >
                <StarIcon size={10} /> EMAIL
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
