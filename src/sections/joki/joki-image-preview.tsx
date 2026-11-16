import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X } from '@phosphor-icons/react'

import type { GalleryItem } from '@/types/joki'

interface JokiImagePreviewProps {
  item: GalleryItem | null
  onClose: () => void
}

const ease = [0.16, 1, 0.3, 1] as const

export function JokiImagePreview({
  item,
  onClose,
}: JokiImagePreviewProps) {
  useEffect(() => {
    if (!item) return

    const previousOverflow = document.body.style.overflow

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [item, onClose])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="fullscreen-gallery"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#11110f]/95 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau gambar ${item.title}`}
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup gambar penuh"
            className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-black sm:right-7 sm:top-7"
          >
            <X size={22} />
          </button>

          <motion.figure
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease }}
            className="flex max-h-full w-full max-w-[1500px] flex-col items-center justify-center gap-4"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex min-h-0 w-full flex-1 items-center justify-center">
              <img
                src={item.image}
                alt={item.title}
                className="max-h-[78dvh] max-w-full object-contain"
              />
            </div>

            <figcaption className="flex w-full max-w-5xl flex-col justify-between gap-3 text-white sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e3c66d]">
                  {item.category}
                </p>
                <h2 className="mt-1 font-jakarta text-xl font-semibold sm:text-2xl">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs text-white/60">
                  {item.subtitle}
                </p>
              </div>

              <p className="text-xs text-white/50">
                Klik area luar gambar atau tekan Esc untuk menutup
              </p>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  )
}