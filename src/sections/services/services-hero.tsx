import { Link } from '@tanstack/react-router'
import { motion } from 'motion/react'
import { ArrowUpRight } from '@phosphor-icons/react'

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
      {children}
    </p>
  )
}

export function ServicesHero() {
  return (
    <section className="px-5 pb-14 pt-24 sm:px-8 sm:pb-20 sm:pt-32 lg:px-10 lg:pt-36">
      <div className="mx-auto max-w-content">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <SectionLabel>Services / What I Do</SectionLabel>

          <div className="mt-7 grid gap-7 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <h1 className="max-w-4xl font-jakarta text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl md:text-6xl lg:text-7xl">
              Turning ideas into{' '}
              <span className="text-accent">
                digital experiences.
              </span>
            </h1>

            <div className="max-w-md md:justify-self-end">
              <p className="font-inter text-sm leading-7 text-muted sm:text-base">
                Solusi desain dan pengembangan website untuk
                membantu mewujudkan ide menjadi pengalaman digital
                yang fungsional, responsif, dan mudah digunakan.
              </p>

              <Link
                to="/contact"
                className="group mt-5 inline-flex items-center gap-2 font-inter text-sm font-semibold text-foreground transition-colors hover:text-accent"
              >
                Mulai konsultasi
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>

          <div className="mt-12 flex items-center justify-between border-y border-border py-4">
            <span className="font-inter text-[10px] font-medium uppercase tracking-[0.16em] text-muted sm:text-xs">
              Services & Capabilities
            </span>

            <span className="font-inter text-xs tabular-nums text-muted">
              06 Services
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}