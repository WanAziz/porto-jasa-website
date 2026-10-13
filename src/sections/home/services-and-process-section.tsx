import { Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Browser,
  Code,
  MagnifyingGlass,
  Palette,
  Lightbulb,
  PenNib,
  Terminal,
  Rocket,
  ArrowRight,
} from '@phosphor-icons/react'
import { SectionHeading } from '#/components/shared/section-heading'

const services = [
  {
    number: '01',
    title: 'UI / UX Design',
    description: 'Struktur halaman & antarmuka intuitif.',
    icon: MagnifyingGlass,
  },
  {
    number: '02',
    title: 'Website Design',
    description: 'Visual modern yang selaras dengan karakter brand.',
    icon: Palette,
  },
  {
    number: '03',
    title: 'Web Development',
    description: 'Implementasi responsif dengan performa optimal.',
    icon: Code,
  },
  {
    number: '04',
    title: 'Landing Page',
    description: 'Halaman promosi terarah untuk konversi bisnis.',
    icon: Browser,
  },
]

const workflowSteps = [
  { step: '01', title: 'Discover', icon: Lightbulb },
  { step: '02', title: 'Design', icon: PenNib },
  { step: '03', title: 'Develop', icon: Terminal },
  { step: '04', title: 'Launch', icon: Rocket },
]

export function ServicesAndProcessSection() {
  return (
    <section
      id="services"
      className="bg-surface py-24 transition-colors duration-300 sm:py-28 lg:py-32"
    >
      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-10">
        {/* Header Section */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            title="Design-led. Built for real use."
            description="Dari ide awal hingga website siap diluncurkan, setiap proyek dirancang presisi sesuai kebutuhan dan tujuan bisnis Anda."
          />

          <Link
            to="/services"
            className="group inline-flex w-fit shrink-0 items-center gap-2 font-inter text-sm font-medium text-foreground transition-colors hover:text-accent"
          >
            Explore services
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Services Grid */}
        <div className="mt-14">
          <div className="mb-2 flex items-center justify-between border-b-[0.5px] border-border pb-4">
            {/* Section label jika diperlukan */}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon

              return (
                <motion.div
                  key={service.number}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className={[
                    'group relative flex flex-col justify-between p-6 sm:p-8',
                    'border-b-[0.5px] border-border',
                    'bg-surface  transition-colors duration-300',
                    'hover:bg-surface-hover',
                    index < 3 ? 'lg:border-r-[0.5px] lg:border-border' : '',
                    index % 2 === 0
                      ? 'sm:border-r-[0.5px] sm:border-border lg:border-r-[0.5px]'
                      : 'sm:border-r-0',
                  ].join(' ')}
                >
                  {/* Number and icon */}
                  <div className="flex items-center justify-between">
                    <span className="font-inter text-[10px] font-semibold tracking-[0.16em] text-muted">
                      /{service.number}
                    </span>

                    <Icon
                      size={20}
                      weight="regular"
                      className="text-muted transition-colors duration-300 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Service information */}
                  <div className="mt-12">
                    <h3 className="font-jakarta text-lg font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent">
                      {service.title}
                    </h3>

                    <p className="mt-2 font-inter text-xs leading-relaxed text-muted">
                      {service.description}
                    </p>
                  </div>

                  {/* Bottom indicator */}
                  <div className="mt-8 h-px w-full bg-border transition-colors duration-300 group-hover:bg-accent" />
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Workflow Timeline Section (Di bawah, dengan animasi berjalan otomatis dari kiri ke kanan) */}
        <div className="mt-16 overflow-hidden">
          {/* Marquee / Auto-scrolling horizontal workflow track */}
          <div className="relative flex w-full overflow-hidden py-4">
            {/* Gradient mask di sisi kiri dan kanan agar transisi mulus */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background-soft to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background-soft to-transparent" />

            <motion.div
              className="flex min-w-full shrink-0 items-center justify-around gap-8 sm:gap-16"
              animate={{ x: ['0%', '-50%'] }}
              transition={{
                duration: 20,
                ease: 'linear',
                repeat: Infinity,
              }}
            >
              {/* Render dua kali item workflow agar animasi infinite loop mulus tanpa jeda */}
              {[...workflowSteps, ...workflowSteps].map((step, idx) => {
                const StepIcon = step.icon
                return (
                  <div
                    key={`${step.step}-${idx}`}
                    className="flex items-center gap-4 rounded-full border border-border bg-surface px-6 py-3.5 shadow-sm transition-colors duration-300 hover:border-accent"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-light text-accent">
                      <StepIcon size={18} weight="duotone" />
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="font-inter text-[10px] font-semibold text-muted tracking-widest">
                        /{step.step}
                      </span>
                      <span className="font-jakarta text-sm font-semibold tracking-tight text-foreground whitespace-nowrap">
                        {step.title}
                      </span>
                    </div>
                  </div>
                )
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
