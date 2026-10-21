
import { motion } from 'motion/react'
import { ArrowUpRight, CheckCircle } from '@phosphor-icons/react'

const ENTER_EASE = [0.16, 1, 0.3, 1] as const

export function ContactHero() {
  return (
    <section className="grid gap-4 md:grid-cols-12 lg:gap-5">
      {/* Headline */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.6,
          ease: ENTER_EASE,
        }}
        className="flex min-h-[340px] flex-col justify-between bg-background-soft p-7 sm:p-10 md:col-span-7 lg:min-h-[440px] lg:p-12"
      >
        <div>
          <h1 className="max-w-xl font-jakarta text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-foreground sm:text-5xl lg:text-6xl">
            Let&apos;s build something
            <span className="text-accent"> meaningful.</span>
          </h1>

          <p className="mt-6 max-w-md font-inter text-sm leading-7 text-muted sm:text-base sm:leading-8">
            Punya ide untuk website atau produk digital?
            Ceritakan kebutuhanmu. Kita kembangkan ide tersebut
            menjadi pengalaman digital yang fungsional dan berkesan.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-5">
          <button
            className="inline-flex items-center gap-3 bg-primary px-6 py-3.5 text-sm font-medium text-inverse transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            Start a project
            <ArrowUpRight size={18} />
          </button>

          <span className="flex items-center gap-2 text-xs text-muted">
            <CheckCircle size={16} className="text-accent" />
            Personal approach
          </span>
        </div>
      </motion.div>

      {/* Square image: automatically follows .dark */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.8,
          delay: 0.1,
          ease: ENTER_EASE,
        }}
        className="contact-hero-visual relative min-w-0 overflow-hidden md:col-span-5"
      >
        {/* Light mode */}
        <img
          src="/light.png"
          alt="Ilustrasi tema terang"
          className="contact-hero-light aspect-square w-full object-cover"
          fetchPriority="high"
        />

        {/* Dark mode */}
        <img
          src="/dark.png"
          alt="Ilustrasi tema gelap"
          className="contact-hero-dark aspect-square w-full object-cover"
          fetchPriority="high"
        />

        {/* Caption */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-6 pt-20 sm:p-8 hidden lg:block">
          <p className="text-xs uppercase tracking-[0.18em] text-white/75">
            Design with purpose
          </p>

          <p className="mt-2 max-w-xs font-jakarta text-xl font-medium text-white sm:text-2xl">
            Good ideas deserve a great digital experience.
          </p>
        </div>
      </motion.div>
    </section>
  )
}
