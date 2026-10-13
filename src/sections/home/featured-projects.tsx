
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
    imageAlt: 'Kopi dan suasana coffee shop Karsa Coffee',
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
    imageAlt: 'Visual desain kreatif Sagara Studio',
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

export function FeaturedProjects() {
  return (
    <section className="relative overflow-hidden bg-background py-24 transition-colors duration-300 sm:py-32 lg:py-36">
      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-10">

        {/* Section heading */}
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
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1.5"
            >
              →
            </span>
          </Link>
        </div>

        {/* Projects grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
              className={`group relative ${project.span}`}
            >
              <Link
                to="/projects/$slug"
                params={{ slug: project.slug }}
                className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <div
                  className={`relative isolate w-full overflow-hidden rounded-[1.5rem] bg-background-muted ${project.aspect}`}
                >
                  {/* Project image */}
                  <motion.img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />

                  {/* Gradient khusus area teks bawah */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[55%] bg-gradient-to-t from-black/85 via-black/45 to-transparent transition-opacity duration-300 group-hover:from-black/90 group-hover:via-black/50"
                  />

                  {/* Number and year */}
                  <div className="absolute left-5 top-5 z-10 flex items-center gap-2 sm:left-6 sm:top-6">
                    <span className="border border-white/25 bg-black/35 px-3 py-1 font-inter text-[10px] font-medium uppercase tracking-wider text-white backdrop-blur-md sm:text-[11px]">
                      0{index + 1}
                    </span>

                    <span className="border border-white/25 bg-black/35 px-3 py-1 font-inter text-[10px] font-medium text-white/90 backdrop-blur-md sm:text-[11px]">
                      {project.year}
                    </span>
                  </div>

                  {/* Project link arrow */}
                  <div className="absolute bottom-5 right-5 z-10 flex size-11 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg transition-all duration-300 group-hover:rotate-45 group-hover:bg-accent group-hover:text-white sm:bottom-6 sm:right-6 sm:size-12">
                    <span className="text-xl" aria-hidden="true">
                      ↗
                    </span>
                  </div>

                  {/* Caption */}
                  <div className="absolute bottom-6 left-5 right-20 z-10 sm:bottom-7 sm:left-7 sm:right-24">
                    <p className="font-inter text-[10px] font-medium uppercase tracking-[0.16em] text-white/80 sm:text-xs">
                      {project.type}
                    </p>

                    <h3 className="mt-2 font-jakarta text-2xl font-bold tracking-tight text-white drop-shadow-sm sm:text-3xl lg:text-4xl">
                      {project.name}
                    </h3>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}