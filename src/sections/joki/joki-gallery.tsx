import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowsOutSimple, ArrowUpRight } from '@phosphor-icons/react'

import { galleryItems } from '@/data/joki'
import { categories } from '@/types/joki'
import type { Category, GalleryItem } from '@/types/joki'
import { JokiImagePreview } from './joki-image-preview'

const ease = [0.16, 1, 0.3, 1] as const

export function JokiGallery() {
  const [activeCategory, setActiveCategory] =
    useState<Category>('Semua')

  const [selectedItem, setSelectedItem] =
    useState<GalleryItem | null>(null)

  const filteredItems =
    activeCategory === 'Semua'
      ? galleryItems
      : galleryItems.filter(
          (item) => item.category === activeCategory,
        )

  const closePreview = useCallback(() => {
    setSelectedItem(null)
  }, [])

  return (
    <>
      <section
        id="gallery"
        className="mx-auto max-w-[1440px] scroll-mt-8 px-5 pb-24 pt-20 sm:px-8 sm:pb-32 sm:pt-28 lg:px-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease }}
          className="mb-10 flex flex-col justify-between gap-6 sm:mb-12 lg:flex-row lg:items-end"
        >
          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ad872c] sm:text-xs">
              The collection
            </p>

            <h2 className="font-jakarta text-3xl font-semibold tracking-[-0.05em] sm:text-4xl md:text-5xl">
              Explore by interest.
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-[#777568]">
              Kumpulan referensi visual untuk membuka ide dan
              menemukan gaya yang sesuai.
            </p>
          </div>

          <p className="text-xs text-[#8c8878]" aria-live="polite">
            {filteredItems.length} karya / selected collection
          </p>
        </motion.div>

        {/* FILTER KATEGORI */}
        <div
          className="mb-10 flex gap-2 overflow-x-auto pb-2 sm:mb-12 sm:flex-wrap sm:overflow-visible"
          role="group"
          aria-label="Filter galeri berdasarkan kategori"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={[
                  'shrink-0 px-5 py-3 text-xs font-medium transition-colors duration-200 sm:text-sm',
                  isActive
                    ? 'bg-[#d7b45b] text-[#282312]'
                    : 'bg-[#f5f2e9] text-[#777568] hover:bg-[#eee5cc] hover:text-[#3d3422]',
                ].join(' ')}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* MASONRY GALLERY */}
        <motion.div
          layout
          className="columns-1 gap-x-5 sm:columns-2 lg:columns-3 xl:columns-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.article
                layout
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(index * 0.035, 0.24),
                  ease,
                  layout: { duration: 0.35, ease },
                }}
                className="mb-7 break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`Buka gambar ${item.title} dalam layar penuh`}
                  className="group relative block w-full overflow-hidden bg-[#f2eee2] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ad872c]"
                >
                  <div
                    className="relative w-full overflow-hidden"
                    style={{ aspectRatio: item.ratio }}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                      <div className="min-w-0">
                        <span className="mb-2 inline-block text-[9px] font-semibold uppercase tracking-[0.18em] text-[#f1d786] sm:text-[10px]">
                          {item.category}
                        </span>

                        <h3 className="font-jakarta text-lg font-semibold leading-tight tracking-tight text-white sm:text-xl">
                          {item.title}
                        </h3>

                        <p className="mt-1.5 text-[11px] leading-5 text-white/75 sm:text-xs">
                          {item.subtitle}
                        </p>
                      </div>

                      <span className="mb-0.5 flex size-9 shrink-0 items-center justify-center border border-white/45 text-white transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#29251c]">
                        <ArrowsOutSimple size={16} />
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-sm text-[#777568]">
              Belum ada karya untuk kategori ini.
            </p>

            <button
              type="button"
              onClick={() => setActiveCategory('Semua')}
              className="mt-4 text-sm font-semibold text-[#9a7826] underline underline-offset-4"
            >
              Lihat semua karya
            </button>
          </div>
        )}

        {/* FOOTER GALERI */}
        <div className="mt-12 flex items-center justify-between gap-4 border-t border-[#e9e2d1] pt-6">
          <p className="text-xs text-[#898576]">
            A collection of ideas and possibilities.
          </p>

          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#5f512f] transition-colors hover:text-[#b18c31]"
          >
            Back to top
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      <JokiImagePreview
        item={selectedItem}
        onClose={closePreview}
      />
    </>
  )
}