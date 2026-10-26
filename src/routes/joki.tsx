
import { useEffect, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowDownRight,
  ArrowUpRight,
  ArrowsOutSimple,
  CaretDown,
  Sparkle,
  X,
} from '@phosphor-icons/react'

export const Route = createFileRoute('/joki')({
  component: JokiPage,
  head: () => ({
    meta: [
      { title: 'Joki — Creative Gallery & Inspiration' },
      {
        name: 'description',
        content:
          'Jelajahi koleksi visual, desain, dan berbagai inspirasi kreatif.',
      },
    ],
  }),
})

const categories = [
  'Semua',
  'Website',
  'UI/UX',
  'Branding',
  'Poster',
  'Ilustrasi',
] as const

type Category = (typeof categories)[number]
type GalleryCategory = Exclude<Category, 'Semua'>

type GalleryItem = {
  id: number
  title: string
  subtitle: string
  category: GalleryCategory
  image: string
  ratio: string
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: 'Digital Presence',
    subtitle: 'Website Design · 2026',
    category: 'Website',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
    ratio: '4 / 5',
  },
  {
    id: 2,
    title: 'Color in Motion',
    subtitle: 'Visual Exploration',
    category: 'Ilustrasi',
    image:
      'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1200&q=85',
    ratio: '4 / 3',
  },
  {
    id: 3,
    title: 'Less, But Better',
    subtitle: 'Interface Design',
    category: 'UI/UX',
    image:
      'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=85',
    ratio: '3 / 4',
  },
  {
    id: 4,
    title: 'The Golden Hour',
    subtitle: 'Poster Collection',
    category: 'Poster',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85',
    ratio: '4 / 5',
  },
  {
    id: 5,
    title: 'A Better Workspace',
    subtitle: 'Digital Experience',
    category: 'Website',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85',
    ratio: '5 / 4',
  },
  {
    id: 6,
    title: 'Form & Identity',
    subtitle: 'Brand Direction',
    category: 'Branding',
    image:
      'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1200&q=85',
    ratio: '4 / 5',
  },
  {
    id: 7,
    title: 'Creative Canvas',
    subtitle: 'Visual Study',
    category: 'Ilustrasi',
    image:
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=85',
    ratio: '4 / 3',
  },
  {
    id: 8,
    title: 'A Simple Interface',
    subtitle: 'User Experience',
    category: 'UI/UX',
    image:
      'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=85',
    ratio: '3 / 4',
  },
  {
    id: 9,
    title: 'Ideas on Paper',
    subtitle: 'Poster Design',
    category: 'Poster',
    image:
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=85',
    ratio: '4 / 5',
  },
  {
    id: 10,
    title: 'Modern Essentials',
    subtitle: 'Brand Identity',
    category: 'Branding',
    image:
      'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1200&q=85',
    ratio: '5 / 4',
  },
  {
    id: 11,
    title: 'Into the Details',
    subtitle: 'Web Experience',
    category: 'Website',
    image:
      'https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=1200&q=85',
    ratio: '4 / 5',
  },
  {
    id: 12,
    title: 'Shapes & Stories',
    subtitle: 'Visual Exploration',
    category: 'Ilustrasi',
    image:
      'https://images.unsplash.com/photo-1501472312651-726afe119ff1?auto=format&fit=crop&w=1200&q=85',
    ratio: '4 / 3',
  },
]

const features = [
  {
    id: 1,
    number: '01',
    label: 'Visual inspiration',
    eyebrow: 'Collect ideas',
    title: 'Find your next visual direction.',
    description:
      'Temukan referensi warna, komposisi, fotografi, dan gaya visual untuk memulai ide baru.',
    points: ['Color & mood', 'Composition', 'Visual references'],
  },
  {
    id: 2,
    number: '02',
    label: 'Creative direction',
    eyebrow: 'Build a concept',
    title: 'Give every idea a clear identity.',
    description:
      'Jelajahi pendekatan visual yang membantu sebuah ide memiliki karakter, tujuan, dan arah yang konsisten.',
    points: ['Art direction', 'Brand character', 'Visual language'],
  },
  {
    id: 3,
    number: '03',
    label: 'Design exploration',
    eyebrow: 'Explore possibilities',
    title: 'Make room for better solutions.',
    description:
      'Lihat berbagai eksperimen layout, bentuk, tipografi, dan pengalaman digital untuk menemukan solusi yang tepat.',
    points: ['Layout studies', 'Typography', 'Digital experience'],
  },
  {
    id: 4,
    number: '04',
    label: 'Fresh perspectives',
    eyebrow: 'Think differently',
    title: 'See familiar things differently.',
    description:
      'Perluas sudut pandang melalui kombinasi referensi yang membuka kemungkinan dan pendekatan kreatif baru.',
    points: ['New perspectives', 'Unexpected ideas', 'Creative discovery'],
  },
]

const ease = [0.16, 1, 0.3, 1] as const
const AUTOPLAY_DELAY = 4500

function JokiPage() {
  const [activeCategory, setActiveCategory] =
    useState<Category>('Semua')
  const [activeFeature, setActiveFeature] = useState(0)
  const [selectedItem, setSelectedItem] =
    useState<GalleryItem | null>(null)

  const filteredItems =
    activeCategory === 'Semua'
      ? galleryItems
      : galleryItems.filter(
          (item) => item.category === activeCategory,
        )

  // Accordion otomatis bergantian.
  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveFeature((current) => (current + 1) % features.length)
    }, AUTOPLAY_DELAY)

    return () => window.clearInterval(interval)
  }, [])

  // Kunci scroll dan tutup preview dengan tombol Escape.
  useEffect(() => {
    if (!selectedItem) return

    const previousOverflow = document.body.style.overflow

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null)
      }
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedItem])

  return (
    <main
      id="top"
      className="min-h-screen overflow-hidden bg-[#fffefa] text-[#202017]"
    >
      {/* HERO */}
      <section className="mx-auto max-w-[1440px] px-5 pb-20 pt-20 sm:px-8 sm:pb-28 sm:pt-28 lg:px-12 lg:pb-32 lg:pt-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="lg:col-span-7"
          >
            <div className="mb-7 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-[#9a7826]">
              <Sparkle size={17} weight="fill" />
              A curated creative space
            </div>

            <h1 className="max-w-4xl font-jakarta text-5xl font-semibold leading-[1.04] tracking-[-0.065em] sm:text-6xl md:text-7xl lg:text-[88px]">
              Good ideas
              <br />
              deserve to be
              <span className="text-[#c49a32]"> seen.</span>
            </h1>

            <p className="mt-7 max-w-lg text-sm leading-7 text-[#777568] sm:text-base sm:leading-8">
              Ruang untuk menemukan inspirasi, menjelajahi ide,
              dan melihat berbagai kemungkinan melalui karya
              visual yang sederhana dan bermakna.
            </p>

            <a
              href="#gallery"
              className="mt-9 inline-flex items-center gap-4 bg-[#d7b45b] px-6 py-4 text-sm font-semibold text-[#282312] transition-colors hover:bg-[#c8a345] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a98327]"
            >
              Explore the gallery
              <ArrowDownRight size={19} />
            </a>

            <div className="mt-12 flex items-center gap-4 text-xs text-[#8c8878]">
              <span className="h-px w-10 bg-[#d7b45b]" />
              A space for ideas, design & discovery
            </div>
          </motion.div>

          {/* HERO VISUAL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease }}
            className="relative lg:col-span-5"
          >
            <div className="relative ml-auto max-w-[480px]">
              <img
                src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=85"
                alt="Studio kreatif dengan berbagai karya visual"
                className="aspect-[4/5] w-full object-cover"
                fetchPriority="high"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent p-6 pt-24 sm:p-8 sm:pt-28">
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/70">
                  Made to inspire
                </p>
                <p className="mt-2 max-w-xs font-jakarta text-xl font-medium text-white sm:text-2xl">
                  A little space for creativity.
                </p>
              </div>

              <div
                aria-hidden="true"
                className="absolute -right-3 -top-3 -z-0 h-20 w-20 bg-[#f0dfaa] sm:-right-5 sm:-top-5 sm:h-28 sm:w-28"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURE STRIP — BAGIAN TERPISAH DARI HERO */}
      <section
        aria-label="Creative collection highlights"
        className="bg-[#f5f0e3] py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease }}
            className="mb-10 flex flex-col justify-between gap-4 sm:mb-14 sm:flex-row sm:items-end"
          >
            <div>
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9a7826] sm:text-xs">
                Discover the possibilities
              </p>
              <h2 className="max-w-xl font-jakarta text-3xl font-semibold tracking-[-0.05em] sm:text-4xl md:text-5xl">
                More than just inspiration.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#777568]">
              Empat cara untuk menjelajahi ide dan menemukan
              arah kreatif yang tepat.
            </p>
          </motion.div>

          {/* EMPAT KARTU TANPA BORDER MEMBULAT */}
          <div className="grid grid-cols-1 gap-px bg-[#e6dcc4] sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const isActive = activeFeature === index

              return (
                <motion.button
                  key={feature.id}
                  type="button"
                  aria-expanded={isActive}
                  aria-controls="feature-detail"
                  onClick={() => setActiveFeature(index)}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.07,
                    ease,
                  }}
                  className={[
                    'group relative min-h-[170px] bg-[#f5f0e3] p-6 text-left transition-colors duration-300 sm:min-h-[190px] sm:p-7',
                    isActive ? 'bg-[#eae0c8]' : 'hover:bg-[#efe7d5]',
                  ].join(' ')}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-inter text-xs font-medium tracking-[0.15em] text-[#a98a3e]">
                      {feature.number}
                    </span>

                    <CaretDown
                      size={17}
                      className={[
                        'text-[#9a7826] transition-transform duration-300',
                        isActive ? 'rotate-180' : '',
                      ].join(' ')}
                    />
                  </div>

                  <h3 className="mt-9 font-jakarta text-base font-semibold tracking-tight text-[#51472f] sm:text-lg">
                    {feature.label}
                  </h3>

                  <div className="mt-3 flex items-center gap-2">
                    <span
                      className={[
                        'h-1 transition-all duration-500',
                        isActive
                          ? 'w-12 bg-[#b18c31]'
                          : 'w-5 bg-[#d8cba9]',
                      ].join(' ')}
                    />
                    <span className="text-[10px] uppercase tracking-[0.12em] text-[#8b8067]">
                      {isActive ? 'Now exploring' : 'Discover more'}
                    </span>
                  </div>

                  {/* Progress bar otomatis */}
                  {isActive && (
                    <motion.span
                      key={`progress-${feature.id}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: AUTOPLAY_DELAY / 1000,
                        ease: 'linear',
                      }}
                      className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[#b18c31]"
                    />
                  )}
                </motion.button>
              )
            })}
          </div>

          {/* DETAIL TERPISAH DI BAWAH STRIP */}
          <AnimatePresence mode="wait">
            <motion.div
              key={features[activeFeature].id}
              id="feature-detail"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease }}
              className="mt-5 grid gap-8 bg-[#fffefa] p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-14"
            >
              <div className="lg:col-span-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a98a3e]">
                  {features[activeFeature].eyebrow}
                </p>

                <h3 className="mt-4 max-w-2xl font-jakarta text-2xl font-semibold leading-tight tracking-[-0.045em] sm:text-3xl md:text-4xl">
                  {features[activeFeature].title}
                </h3>

                <p className="mt-5 max-w-xl text-sm leading-7 text-[#777568] sm:text-base sm:leading-8">
                  {features[activeFeature].description}
                </p>
              </div>

              <div className="lg:col-span-5">
                <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9a7826]">
                  What you can explore
                </p>

                <div className="divide-y divide-[#eee6d6]">
                  {features[activeFeature].points.map((point, index) => (
                    <div
                      key={point}
                      className="flex items-center gap-4 py-4"
                    >
                      <span className="font-inter text-xs text-[#b18c31]">
                        0{index + 1}
                      </span>
                      <span className="text-sm font-medium text-[#51472f]">
                        {point}
                      </span>
                      <ArrowUpRight
                        size={16}
                        className="ml-auto text-[#a98a3e]"
                      />
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-[10px] leading-5 text-[#9a9382]">
                  FEATURE {String(activeFeature + 1).padStart(2, '0')} /{' '}
                  {String(features.length).padStart(2, '0')} ·
                  AUTO EXPLORATION
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigasi fitur manual */}
          <div className="mt-7 flex items-center justify-between gap-4">
            <p className="text-xs text-[#8b8067]">
              Explore at your own pace.
            </p>

            <div className="flex gap-2">
              {features.map((feature, index) => (
                <button
                  key={feature.id}
                  type="button"
                  aria-label={`Tampilkan fitur ${feature.label}`}
                  aria-pressed={activeFeature === index}
                  onClick={() => setActiveFeature(index)}
                  className={[
                    'h-1.5 transition-all duration-300',
                    activeFeature === index
                      ? 'w-9 bg-[#a98a3e]'
                      : 'w-3 bg-[#d7c9a9] hover:bg-[#bba66f]',
                  ].join(' ')}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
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

          <p
            className="text-xs text-[#8c8878]"
            aria-live="polite"
          >
            {filteredItems.length} karya / selected collection
          </p>
        </motion.div>

        {/* FILTER */}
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
        <motion.div layout className="columns-1 gap-x-5 sm:columns-2 lg:columns-3 xl:columns-4">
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

        {/* GALLERY FOOTER */}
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

      {/* FULLSCREEN IMAGE PREVIEW */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            key="fullscreen-gallery"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#11110f]/95 p-4 backdrop-blur-sm sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`Pratinjau gambar ${selectedItem.title}`}
            onClick={() => setSelectedItem(null)}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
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
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="max-h-[78dvh] max-w-full object-contain"
                />
              </div>

              <figcaption className="flex w-full max-w-5xl flex-col justify-between gap-3 text-white sm:flex-row sm:items-end">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e3c66d]">
                    {selectedItem.category}
                  </p>

                  <h2 className="mt-1 font-jakarta text-xl font-semibold sm:text-2xl">
                    {selectedItem.title}
                  </h2>

                  <p className="mt-1 text-xs text-white/60">
                    {selectedItem.subtitle}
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
    </main>
  )
}
