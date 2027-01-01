
import { motion } from 'motion/react'
import { ArrowDownRight, Sparkle } from '@phosphor-icons/react'

const ease = [0.16, 1, 0.3, 1] as const

export function JokiHero() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 pb-20 pt-20 sm:px-8 sm:pb-28 sm:pt-28 lg:px-12 lg:pb-32 lg:pt-32">
      <div className="relative isolate grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">

        {/* TEXT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="relative z-10 lg:col-span-7"
        >
          <div className="mb-7 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-[#9a7826]">
            <Sparkle size={17} weight="fill" />
            Your Academic Task Partner
          </div>

          <h1 className="max-w-4xl font-jakarta text-5xl font-semibold leading-[1.04] tracking-[-0.065em] sm:text-6xl md:text-7xl lg:text-[88px]">
            Your tasks,
            <br />
            our expertise,
            <span className="text-[#c49a32]"> better results.</span>
          </h1>

          <p className="mt-7 max-w-lg text-sm leading-7 text-[#777568] sm:text-base sm:leading-8">
            Solusi pengerjaan tugas yang praktis dan profesional.
            Mulai dari tugas akademik, pengolahan data Excel,
            presentasi PowerPoint, video, grafik, diagram,
            hingga pembuatan dan pengembangan program.
            Kami siap membantu mewujudkan pekerjaanmu
            dengan hasil yang rapi dan berkualitas.
          </p>

          <a
            href="#layanan"
            className="mt-9 inline-flex items-center gap-4 bg-[#d7b45b] px-6 py-4 text-sm font-semibold text-[#282312] transition-colors hover:bg-[#c8a345] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a98327]"
          >
            Explore Our Services
            <ArrowDownRight size={19} />
          </a>
        </motion.div>

        {/* IMAGE BACKGROUND ON MOBILE & TABLET */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.12, ease }}
          className="pointer-events-none absolute inset-0 z-0 lg:relative lg:col-span-5 lg:z-auto"
        >
          <div className="relative h-full w-full lg:ml-auto lg:max-w-[480px]">

            <img
              src="light.png"
              alt="Layanan pengerjaan tugas akademik dan digital"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover opacity-20 sm:opacity-25 lg:relative lg:aspect-[4/5] lg:opacity-100"
            />

            {/* OVERLAY AGAR TEKS TETAP TERBACA */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#fffefa]/90 via-[#fffefa]/65 to-transparent lg:hidden" />

          </div>
        </motion.div>

      </div>
    </section>
  )
}
