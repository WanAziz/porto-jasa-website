import { motion } from 'motion/react'
import { ArrowDownRight, Sparkle } from '@phosphor-icons/react'

const ease = [0.16, 1, 0.3, 1] as const

export function JokiHero() {
  return (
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

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.12, ease }}
          className="relative lg:col-span-5"
        >
          <div className="relative ml-auto max-w-[480px]">
            <img
              src="light.png"
              alt="Studio kreatif dengan berbagai karya visual"
              fetchPriority="high"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}