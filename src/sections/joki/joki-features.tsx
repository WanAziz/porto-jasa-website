import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, CaretDown } from '@phosphor-icons/react'

import { features } from '@/data/joki'

const ease = [0.16, 1, 0.3, 1] as const
const AUTOPLAY_DELAY = 4500

export function JokiFeatures() {
  const [activeFeature, setActiveFeature] = useState(0)

  // Autoplay dimulai ulang setiap kali activeFeature berubah.
  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setActiveFeature((current) => (current + 1) % features.length)
    }, AUTOPLAY_DELAY)

    return () => window.clearTimeout(timeout)
  }, [activeFeature])

  // Klik fitur juga langsung mengganti state.
  const handleFeatureChange = (index: number) => {
    setActiveFeature(index)
  }

  const currentFeature = features[activeFeature]

  return (
    <section
      aria-label="Creative collection highlights"
      className="bg-[#f5f0e3] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section heading */}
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

        {/* Feature selector */}
        <div className="grid grid-cols-1 gap-px bg-[#e6dcc4] sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const isActive = activeFeature === index

            return (
              <motion.button
                key={feature.id}
                type="button"
                aria-expanded={isActive}
                aria-controls="feature-detail"
                aria-pressed={isActive}
                onClick={() => handleFeatureChange(index)}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.07,
                  ease,
                }}
                className={[
                  'group relative min-h-[170px] overflow-hidden bg-[#f5f0e3] p-6 text-left transition-colors duration-300 sm:min-h-[190px] sm:p-7',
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
                      'h-1 transition-all duration-300',
                      isActive ? 'w-12 bg-[#b18c31]' : 'w-5 bg-[#d8cba9]',
                    ].join(' ')}
                  />

                  <span className="text-[10px] uppercase tracking-[0.12em] text-[#8b8067]">
                    {isActive ? 'Now exploring' : 'Discover more'}
                  </span>
                </div>

                {/* Progress di-reset saat fitur aktif berubah */}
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

        {/* Feature detail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentFeature.id}
            id="feature-detail"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease }}
            className="mt-5 grid gap-8 bg-[#fffefa] p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-14"
          >
            <div className="lg:col-span-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a98a3e]">
                {currentFeature.eyebrow}
              </p>

              <h3 className="mt-4 max-w-2xl font-jakarta text-2xl font-semibold leading-tight tracking-[-0.045em] sm:text-3xl md:text-4xl">
                {currentFeature.title}
              </h3>

              <p className="mt-5 max-w-xl text-sm leading-7 text-[#777568] sm:text-base sm:leading-8">
                {currentFeature.description}
              </p>
            </div>

            <div className="lg:col-span-5">
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9a7826]">
                What you can explore
              </p>

              <div className="divide-y divide-[#eee6d6]">
                {currentFeature.points.map((point, index) => (
                  <div key={point} className="flex items-center gap-4 py-4">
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
                {String(features.length).padStart(2, '0')} · AUTO EXPLORATION
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation indicators */}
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
                onClick={() => handleFeatureChange(index)}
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
  )
}
