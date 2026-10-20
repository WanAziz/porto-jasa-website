
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import { technologies } from '#/data/services'

const VISIBLE_COUNT = 5
const CENTER_INDEX = Math.floor(VISIBLE_COUNT / 2)
const ROTATION_INTERVAL = 2500

export function TechnologyStack() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (technologies.length <= 1) return

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % technologies.length)
    }, ROTATION_INTERVAL)

    return () => window.clearInterval(interval)
  }, [])

  const visibleTechnologies = Array.from(
    { length: Math.min(VISIBLE_COUNT, technologies.length) },
    (_, position) => {
      const offset = position - CENTER_INDEX
      const index =
        (activeIndex + offset + technologies.length) % technologies.length

      return {
        ...technologies[index],
        isCenter: position === CENTER_INDEX,
      }
    },
  )

  return (
    <section className="overflow-hidden border-y border-border px-5 py-24 sm:px-8 sm:py-32 lg:px-10 bg-surface">
      <div className="mx-auto max-w-content">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-jakarta text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Built with the right tools.
          </h2>

          <p className="mx-auto mt-5 max-w-lg font-inter text-sm leading-7 text-muted sm:text-base">
            Teknologi pilihan untuk membangun pengalaman digital yang
            fungsional, responsif, dan mudah digunakan.
          </p>
        </div>

        {/* Technology carousel */}
        <div className="mt-16 sm:mt-20 lg:mt-24">
          <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
            <p className="font-inter text-xs text-foreground-secondary sm:text-sm">
              Technology stack
            </p>

            <span className="font-inter text-xs tabular-nums text-muted">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(technologies.length).padStart(2, '0')}
            </span>
          </div>

          <div
            aria-label="Teknologi yang digunakan"
            className="grid grid-cols-5 items-stretch gap-2 py-8 sm:gap-5 sm:py-10 lg:gap-8"
          >
            <AnimatePresence initial={false} mode="popLayout">
              {visibleTechnologies.map((technology) => {
                const Icon = technology.icon
                const isCenter = technology.isCenter

                return (
                  <motion.article
                    key={technology.name}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{
                      opacity: isCenter ? 1 : 0.5,
                      x: 0,
                      y: isCenter ? -5 : 0,
                      scale: isCenter ? 1 : 0.94,
                    }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{
                      duration: 0.4,
                      ease: 'easeInOut',
                      layout: {
                        duration: 0.4,
                        ease: 'easeInOut',
                      },
                    }}
                    className={[
                      'relative flex min-w-0 flex-col items-center justify-center',
                      'gap-5 border-b px-1 pb-6 pt-5 text-center transition-colors duration-300 sm:gap-6 sm:px-3 sm:pb-8 sm:pt-7',
                      isCenter
                        ? 'border-accent'
                        : 'border-border hover:border-foreground/40',
                    ].join(' ')}
                  >
                    <Icon
                      size={isCenter ? 32 : 25}
                      weight="regular"
                      className={[
                        'shrink-0 transition-colors duration-300 sm:hidden',
                        isCenter ? 'text-accent' : 'text-muted',
                      ].join(' ')}
                      aria-hidden="true"
                    />

                    <Icon
                      size={isCenter ? 38 : 30}
                      weight="regular"
                      className={[
                        'hidden shrink-0 transition-colors duration-300 sm:block',
                        isCenter ? 'text-accent' : 'text-muted',
                      ].join(' ')}
                      aria-hidden="true"
                    />

                    <div className="w-full">
                      <h3
                        className={[
                          'break-words font-jakarta font-medium leading-snug transition-colors duration-300',
                          'text-[10px] sm:text-sm',
                          isCenter ? 'text-accent' : 'text-foreground',
                        ].join(' ')}
                      >
                        {technology.name}
                      </h3>

                      <p className="mt-2 hidden font-inter text-xs text-muted sm:block">
                        {technology.category}
                      </p>
                    </div>

                    {isCenter && (
                      <motion.span
                        layoutId="technology-active-indicator"
                        className="absolute -bottom-px left-1/2 h-0.5 w-8 -translate-x-1/2 bg-accent sm:w-10"
                      />
                    )}
                  </motion.article>
                )
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
