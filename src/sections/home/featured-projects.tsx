import { Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { SectionHeading } from '../../components/shared/section-heading'

const projects = [
  {
    slug: 'the-ride',
    name: 'The Ride',
    type: 'Digital Experience & Motion',
    year: '2026',
    image:
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Detail visual otomotif project The Ride',
    span: 'col-span-1 lg:col-span-8',
    aspect: 'aspect-[16/9] lg:aspect-[21/10]',
  },
  {
    slug: 'karsa-coffee',
    name: 'Karsa Coffee',
    type: 'Brand Website & E-commerce',
    year: '2026',
    image:
      'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Kopi dan suasana coffee shop project Karsa Coffee',
    span: 'col-span-1 lg:col-span-4',
    aspect: 'aspect-[16/10] lg:aspect-[4/5]',
  },
  {
    slug: 'sagara-studio',
    name: 'Sagara Studio',
    type: 'Creative Portfolio',
    year: '2026',
    image:
      'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Referensi visual desain kreatif Sagara Studio',
    span: 'col-span-1 lg:col-span-4',
    aspect: 'aspect-[16/10] lg:aspect-[4/5]',
  },
  {
    slug: 'nusa-property',
    name: 'Nusa Property',
    type: 'Immersive Real Estate',
    year: '2026',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Interior arsitektur project Nusa Property',
    span: 'col-span-1 lg:col-span-8',
    aspect: 'aspect-[16/9] lg:aspect-[21/10]',
  },
]

// Duplikasi data untuk efek seamless infinite marquee carousel baris kedua
const tickerProjects = [...projects, ...projects]

export function FeaturedProjects() {
  return (
    <section className="relative overflow-hidden bg-background py-24 sm:py-32 lg:py-36">
      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-10">
        
        {/* Header Section */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            title="Crafted with purpose & precision."
            description="A non-traditional showcase of digital experiences, conceptual UI, and immersive applications."
          />
          <Link
            to="/projects"
            className="group mb-1 inline-flex w-fit items-center gap-2 font-inter text-sm font-semibold text-foreground transition-colors hover:text-accent"
          >
            Explore archive
            <span className="transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true">
              →
            </span>
          </Link>
        </div>

        {/* Modern Asymmetric Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
              className={`group relative ${project.span}`}
            >
              <Link
                to="/projects/$slug"
                params={{ slug: project.slug }}
                className="block h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {/* Image Container tanpa gaya card kaku */}
                <div className={`relative w-full overflow-hidden rounded-[1.50rem] bg-background-muted ${project.aspect}`}>
                  <motion.img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="h-full w-full object-cover"
                  />
                  
                  {/* Subtle Gradient Overlay agar teks/badge di atas gambar tetap terbaca tajam */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />

                  {/* Badge Nomor & Tahun */}
                  <div className="absolute left-5 top-5 flex items-center gap-2">
                    <span className="rounded-full border border-white/25 bg-black/30 px-3.5 py-1 font-inter text-[11px] font-medium uppercase tracking-wider text-white backdrop-blur-md">
                      0{index + 1}
                    </span>
                    <span className="rounded-full border border-white/25 bg-black/30 px-3.5 py-1 font-inter text-[11px] font-medium text-white/80 backdrop-blur-md">
                      {project.year}
                    </span>
                  </div>

                  {/* Floating Action Button / Arrow */}
                  <div className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-900 shadow-2xl transition-transform duration-500 group-hover:rotate-45 group-hover:bg-accent group-hover:text-white">
                    ↗
                  </div>

                  {/* Caption Info Langsung di Atas Gambar (Gaya Modern Editorial) */}
                  <div className="absolute bottom-6 left-6 right-20">
                    <p className="font-inter text-xs font-medium uppercase tracking-widest text-accent-light">
                      {project.type}
                    </p>
                    <h3 className="mt-1 font-jakarta text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {project.name}
                    </h3>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}