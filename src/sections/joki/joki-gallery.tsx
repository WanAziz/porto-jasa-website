
import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowsOutSimple,
  ArrowUpRight,
} from '@phosphor-icons/react'

import type { Category, GalleryItem } from '@/types/joki'
import { JokiImagePreview } from './joki-image-preview'

const ease = [0.16, 1, 0.3, 1] as const

const ITEMS_PER_PAGE = 12
const STORAGE_KEY = 'joki_gallery_cache_v1'

const API_URL =
  'https://script.google.com/macros/s/AKfycbxGRVvQz4VkXzDeB32u-D2y9OdQkpXmF8T-dpaKXcsjcMFXlrXvozKbLk4DTZLuapvs/exec'

// Variasi aspect ratio yang lebih proporsional
const aspectRatios = [
  '1 / 1',
  '4 / 5',
  '3 / 4',
  '5 / 4',
  '4 / 3',
  '3 / 2',
  '5 / 6',
  '6 / 5',
]

function hashString(value: string): number {
  let hash = 2166136261

  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }

  return hash >>> 0
}

function getAspectRatio(item: GalleryItem): string {
  const seed = [item.id, item.title, item.category, item.image].join('|')
  const index = hashString(seed) % aspectRatios.length

  return aspectRatios[index]
}

// Normalisasi data API
function normalizeGalleryItems(payload: unknown): GalleryItem[] {
  let records: unknown[] = []

  if (Array.isArray(payload)) {
    records = payload
  } else if (typeof payload === 'object' && payload !== null) {
    const data = payload as Record<string, unknown>

    if (Array.isArray(data.data)) {
      records = data.data
    } else if (Array.isArray(data.items)) {
      records = data.items
    }
  }

  const usedIds = new Set<number>()

  return records.reduce<GalleryItem[]>((result, record) => {
    if (typeof record !== 'object' || record === null) {
      return result
    }

    const item = record as Record<string, unknown>

    const title =
      typeof item.title === 'string' ? item.title.trim() : ''

    const category =
      typeof item.cat === 'string'
        ? item.cat.trim()
        : typeof item.category === 'string'
          ? item.category.trim()
          : ''

    const image =
      typeof item.img === 'string'
        ? item.img.trim()
        : typeof item.image === 'string'
          ? item.image.trim()
          : ''

    if (!title || !category || !image) {
      return result
    }

    const seed = `${title}|${category}|${image}`
    const providedId = Number(item.id)

    let id =
      Number.isSafeInteger(providedId) && providedId > 0
        ? providedId
        : hashString(seed)

    while (usedIds.has(id)) {
      id = (id + 1) >>> 0
    }

    usedIds.add(id)

    result.push({
      id,
      title,
      category,
      image,
    })

    return result
  }, [])
}

// Membaca cache
function readGalleryCache(): GalleryItem[] {
  try {
    const cached = localStorage.getItem(STORAGE_KEY)

    if (!cached) return []

    const parsed: unknown = JSON.parse(cached)

    return normalizeGalleryItems(parsed)
  } catch (error) {
    console.error('Gagal membaca cache galeri:', error)
    return []
  }
}

// Menyimpan cache
function saveGalleryCache(items: GalleryItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch (error) {
    console.error('Gagal menyimpan cache galeri:', error)
  }
}

// Komponen gambar
function GalleryImage({
  item,
  aspectRatio,
}: {
  item: GalleryItem
  aspectRatio: string
}) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  return (
    <div
      className="relative w-full overflow-hidden bg-[#eee8d9]"
      style={{ aspectRatio }}
    >
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#eee8d9] via-[#f8f4e9] to-[#e8dfcd]" />
      )}

      {!failed && (
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => {
            setFailed(true)
            setLoaded(true)
          }}
          className={[
            'absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.045]',
            loaded ? 'opacity-100' : 'opacity-0',
          ].join(' ')}
        />
      )}

      {failed && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#eee8d9]">
          <span className="text-xs text-[#9a917c]">
            Image unavailable
          </span>
        </div>
      )}
    </div>
  )
}

// Skeleton loading
function GallerySkeleton() {
  return (
    <div className="columns-2 gap-x-3 sm:columns-3 sm:gap-x-4 lg:columns-4 lg:gap-x-5 xl:columns-5">
      {Array.from({ length: ITEMS_PER_PAGE }).map((_, index) => {
        const ratio = aspectRatios[index % aspectRatios.length]

        return (
          <div key={index} className="mb-4 break-inside-avoid sm:mb-5 lg:mb-6">
            <div
              className="animate-pulse bg-[#eee8d9]"
              style={{ aspectRatio: ratio }}
            />

            <div className="mt-2 space-y-2 sm:mt-3">
              <div className="h-2 w-1/3 animate-pulse bg-[#eee8d9]" />
              <div className="h-3 w-2/3 animate-pulse bg-[#eee8d9]" />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function JokiGallery() {
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [dataSource, setDataSource] = useState<'api' | 'cache' | null>(null)

  const [activeCategory, setActiveCategory] = useState<Category>('Semua')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null)

  // FETCH API DAN FALLBACK LOCAL STORAGE
  useEffect(() => {
    let mounted = true
    const controller = new AbortController()

    const cachedItems = readGalleryCache()

    if (cachedItems.length > 0) {
      setGalleryItems(cachedItems)
      setDataSource('cache')
      setIsLoading(false)
    }

    const fetchGallery = async () => {
      if (!API_URL) {
        if (mounted) {
          setIsLoading(false)
          setLoadError('URL API belum dikonfigurasi.')
        }

        return
      }

      try {
        const response = await fetch(API_URL, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`)
        }

        const payload: unknown = await response.json()
        const items = normalizeGalleryItems(payload)

        if (items.length === 0) {
          throw new Error('Data galeri API kosong atau tidak valid.')
        }

        if (!mounted) return

        setGalleryItems(items)
        saveGalleryCache(items)

        setDataSource('api')
        setLoadError(null)
        setIsLoading(false)
      } catch (error) {
        if (!mounted || controller.signal.aborted) return

        console.error('Gagal mengambil data galeri:', error)

        setIsLoading(false)

        if (cachedItems.length > 0) {
          setGalleryItems(cachedItems)
          setDataSource('cache')

          setLoadError(
            'Tidak dapat memperbarui data. Menampilkan data tersimpan.',
          )
        } else {
          setLoadError(
            'Gagal memuat galeri. Periksa koneksi internet dan coba kembali.',
          )
        }
      }
    }

    void fetchGallery()

    return () => {
      mounted = false
      controller.abort()
    }
  }, [])

  // KATEGORI OTOMATIS
  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(
        galleryItems
          .map((item) => item.category.trim())
          .filter(Boolean),
      ),
    )

    return ['Semua', ...uniqueCategories]
  }, [galleryItems])

  // FILTER KATEGORI
  const filteredItems = useMemo(() => {
    if (activeCategory === 'Semua') {
      return galleryItems
    }

    return galleryItems.filter(
      (item) => item.category.trim() === activeCategory,
    )
  }, [galleryItems, activeCategory])

  // PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(filteredItems.length / ITEMS_PER_PAGE),
  )

  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE

    return filteredItems.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE,
    )
  }, [filteredItems, currentPage])

  useEffect(() => {
    setCurrentPage((current) => Math.min(current, totalPages))
  }, [totalPages])

  // INFORMASI JUMLAH DATA
  const startItem =
    filteredItems.length === 0
      ? 0
      : (currentPage - 1) * ITEMS_PER_PAGE + 1

  const endItem = Math.min(
    currentPage * ITEMS_PER_PAGE,
    filteredItems.length,
  )

  // GANTI KATEGORI
  const handleCategoryChange = (category: Category) => {
    setActiveCategory(category)
    setCurrentPage(1)
  }

  // NAVIGASI HALAMAN
  const handlePreviousPage = () => {
    setCurrentPage((current) => Math.max(1, current - 1))
  }

  const handleNextPage = () => {
    setCurrentPage((current) => Math.min(totalPages, current + 1))
  }

  // IMAGE PREVIEW
  const closePreview = useCallback(() => {
    setSelectedItem(null)
  }, [])

  return (
    <>
      <section
        id="gallery"
        className="mx-auto max-w-[1440px] scroll-mt-8 px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:px-12"
      >
        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease }}
          className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 lg:flex-row lg:items-end"
        >
          <div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ad872c] sm:mb-4 sm:text-xs">
              Testimonials
            </p>

            <h2 className="font-jakarta text-2xl font-semibold tracking-[-0.05em] sm:text-4xl md:text-5xl">
              What clients say.
            </h2>

            <p className="mt-3 max-w-md text-xs leading-6 text-[#777568] sm:mt-4 sm:text-sm sm:leading-7">
              Testimoni nyata dari klien, mahasiswa, dan mitra kerja atas
              ketepatan waktu, kualitas pengerjaan, serta komunikasi yang jelas.
            </p>
          </div>

          <div>
            <p className="text-[11px] text-[#8c8878] sm:text-xs" aria-live="polite">
              {isLoading && galleryItems.length === 0
                ? 'Loading gallery...'
                : `Showing ${startItem}–${endItem} of ${filteredItems.length} works`}
            </p>

            {dataSource && (
              <p className="mt-1 text-[10px] text-[#a99e83]">
                {dataSource === 'api' ? 'Latest data' : 'Saved data'}
              </p>
            )}
          </div>
        </motion.div>

        {/* ERROR / CACHE NOTICE */}
        {loadError && (
          <div
            role="status"
            className="mb-5 border border-[#e9e2d1] bg-[#f5f2e9] px-4 py-3 text-xs text-[#777568]"
          >
            {loadError}
          </div>
        )}

        {/* CATEGORY FILTER + PAGINATION */}
        {categories.length > 1 && (
          <div className="mb-7 flex items-center gap-2 sm:mb-10 sm:gap-3">
            <div
              className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-2"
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
                    onClick={() => handleCategoryChange(category)}
                    className={[
                      'shrink-0 px-3 py-2.5 text-[11px] font-medium capitalize transition-colors duration-200 sm:px-5 sm:py-3 sm:text-sm',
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

            {/* PAGE NAVIGATION */}
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={handlePreviousPage}
                disabled={currentPage <= 1}
                aria-label="Halaman sebelumnya"
                className="flex size-8 items-center justify-center border border-[#e9e2d1] text-[#5f512f] transition-all hover:bg-[#d7b45b] hover:text-[#282312] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent sm:size-10"
              >
                <ArrowLeft size={16} />
              </button>

              <button
                type="button"
                onClick={handleNextPage}
                disabled={currentPage >= totalPages}
                aria-label="Halaman berikutnya"
                className="flex size-8 items-center justify-center border border-[#e9e2d1] text-[#5f512f] transition-all hover:bg-[#d7b45b] hover:text-[#282312] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent sm:size-10"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* LOADING SKELETON / GALLERY */}
        {isLoading && galleryItems.length === 0 ? (
          <GallerySkeleton />
        ) : (
          <motion.div
            layout
            className="columns-2 gap-x-3 sm:columns-3 sm:gap-x-4 lg:columns-4 lg:gap-x-5 xl:columns-5"
          >
            <AnimatePresence mode="popLayout">
              {paginatedItems.map((item, index) => (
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
                  className="mb-4 break-inside-avoid sm:mb-5 lg:mb-6"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    aria-label={`Buka gambar ${item.title} dalam layar penuh`}
                    className="group relative block w-full overflow-hidden bg-[#f2eee2] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ad872c]"
                  >
                    {/* IMAGE */}
                    <GalleryImage
                      item={item}
                      aspectRatio={getAspectRatio(item)}
                    />

                    {/* OVERLAY */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                    {/* IMAGE INFORMATION */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-2.5 sm:gap-3 sm:p-4 lg:p-5">
                      <div className="min-w-0">
                        <span className="mb-1 inline-block text-[8px] font-semibold uppercase tracking-[0.15em] text-[#f1d786] sm:mb-2 sm:text-[10px]">
                          {item.category}
                        </span>

                        <h3 className="line-clamp-2 font-jakarta text-xs font-semibold leading-tight tracking-tight text-white sm:text-sm lg:text-base">
                          {item.title}
                        </h3>
                      </div>

                      <span className="mb-0.5 flex size-7 shrink-0 items-center justify-center border border-white/45 text-white transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#29251c] sm:size-9">
                        <ArrowsOutSimple size={14} />
                      </span>
                    </div>
                  </button>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* EMPTY STATE */}
        {!isLoading && filteredItems.length === 0 && (
          <div className="py-16 text-center sm:py-20">
            <p className="text-xs text-[#777568] sm:text-sm">
              Belum ada karya untuk kategori ini.
            </p>

            {galleryItems.length > 0 && (
              <button
                type="button"
                onClick={() => handleCategoryChange('Semua')}
                className="mt-4 text-xs font-semibold text-[#9a7826] underline underline-offset-4 sm:text-sm"
              >
                Lihat semua karya
              </button>
            )}
          </div>
        )}

        {/* BOTTOM PAGINATION */}
        {filteredItems.length > ITEMS_PER_PAGE && (
          <div className="mt-8 flex items-center justify-between gap-3 border-t border-[#e9e2d1] pt-5 sm:mt-10 sm:gap-4 sm:pt-6">
            <p className="text-[11px] text-[#898576] sm:text-xs">
              Page {currentPage} of {totalPages}
            </p>

            <div className="flex items-center gap-1 sm:gap-2">
              <button
                type="button"
                onClick={handlePreviousPage}
                disabled={currentPage <= 1}
                className="px-3 py-2.5 text-[11px] font-medium text-[#5f512f] transition-colors hover:bg-[#f5f2e9] disabled:opacity-30 sm:px-4 sm:py-3 sm:text-xs"
              >
                Previous
              </button>

              <button
                type="button"
                onClick={handleNextPage}
                disabled={currentPage >= totalPages}
                className="flex items-center gap-1.5 bg-[#d7b45b] px-4 py-2.5 text-[11px] font-semibold text-[#282312] transition-colors hover:bg-[#c8a345] disabled:cursor-not-allowed disabled:opacity-30 sm:gap-2 sm:px-5 sm:py-3 sm:text-xs"
              >
                Next
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}

        {/* FOOTER GALERI */}
        <div className="mt-9 flex items-center justify-between gap-3 border-t border-[#e9e2d1] pt-5 sm:mt-12 sm:gap-4 sm:pt-6">
          <p className="text-[10px] text-[#898576] sm:text-xs">
            A collection of ideas and possibilities.
          </p>

          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault()

              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              })
            }}
            className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-medium text-[#5f512f] transition-colors hover:text-[#b18c31] sm:gap-2 sm:text-xs"
          >
            Back to top
            <ArrowUpRight size={14} />
          </a>
        </div>
      </section>

      {/* IMAGE PREVIEW */}
      <JokiImagePreview
        item={selectedItem}
        onClose={closePreview}
      />
    </>
  )
}
