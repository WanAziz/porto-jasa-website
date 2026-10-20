import { useState } from 'react'
import { motion } from 'motion/react'
import {
  ChatCircleText,
  ClipboardText,
  Code,
  RocketLaunch,
} from '@phosphor-icons/react'
import { processSteps } from '#/data/services'

const stepIcons = [ChatCircleText, ClipboardText, Code, RocketLaunch]

export function WorkProcess() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section className="px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-content">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-5 border-b border-border pb-8 sm:flex-row sm:items-end sm:pb-10">
          <h2 className="max-w-xl font-jakarta text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            A simple process.
            <br />
            <span className="text-muted">Clear results.</span>
          </h2>

          <p className="max-w-sm font-inter text-sm leading-7 text-muted sm:pb-1">
            Empat langkah terarah dari ide awal hingga website siap digunakan.
          </p>
        </div>

        {/* Desktop timeline */}
        <div className="mt-16 hidden md:block lg:mt-20">
          <div className="relative">
            {/* Garis berada di belakang marker */}
            <div className="absolute inset-x-0 top-6 z-0 h-px bg-border" />

            <motion.div
              className="absolute left-0 top-6 z-0 h-px origin-left bg-accent"
              animate={{
                width: `${(activeStep / (processSteps.length - 1)) * 100}%`,
              }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            />

            <div className="relative z-10 grid grid-cols-4">
              {processSteps.map((step, index) => {
                const Icon = stepIcons[index]
                const isActive = activeStep === index

                return (
                  <motion.article
                    key={step.number}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.08,
                      ease: 'easeOut',
                    }}
                    onMouseEnter={() => setActiveStep(index)}
                    onFocus={() => setActiveStep(index)}
                    onClick={() => setActiveStep(index)}
                    tabIndex={0}
                    aria-current={isActive ? 'step' : undefined}
                    className="group min-w-0 cursor-pointer pr-5 outline-none lg:pr-10"
                  >
                    {/* Marker: solid background hides the line behind it */}
                    <motion.div
                      animate={{
                        borderColor: isActive
                          ? 'var(--color-accent)'
                          : 'var(--color-border)',
                        color: isActive
                          ? 'var(--color-accent)'
                          : 'var(--color-muted)',
                      }}
                      transition={{ duration: 0.2 }}
                      className="relative z-20 flex size-12 items-center justify-center border "
                    >
                      <div className="bg-surface">
                        <Icon
                          size={22}
                          weight={isActive ? 'bold' : 'regular'}
                          aria-hidden="true"
                        />
                      </div>
                    </motion.div>

                    {/* Content */}
                    <div className="mt-8">
                      <span
                        className={[
                          'font-inter text-xs tabular-nums tracking-wide transition-colors duration-200',
                          isActive ? 'text-accent' : 'text-muted',
                        ].join(' ')}
                      >
                        STEP {step.number}
                      </span>

                      <h3
                        className={[
                          'mt-3 max-w-[220px] font-jakarta text-lg font-semibold leading-snug tracking-tight transition-colors duration-200 lg:text-xl',
                          isActive ? 'text-accent' : 'text-foreground',
                        ].join(' ')}
                      >
                        {step.title}
                      </h3>

                      <p
                        className={[
                          'mt-4 max-w-[240px] font-inter text-sm leading-7 transition-colors duration-200',
                          isActive ? 'text-foreground-secondary' : 'text-muted',
                        ].join(' ')}
                      >
                        {step.description}
                      </p>

                      <motion.div
                        animate={{ scaleX: isActive ? 1 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-6 h-0.5 w-10 origin-left bg-accent"
                      />
                    </div>
                  </motion.article>
                )
              })}
            </div>
          </div>
        </div>

        {/* Mobile timeline */}
        <div className="mt-12 md:hidden">
          <div className="relative">
            {/* Garis vertikal di belakang marker */}
            <div className="absolute bottom-5 left-5 top-5 z-0 w-px bg-border" />

            <motion.div
              className="absolute left-5 top-5 z-0 w-px origin-top bg-accent"
              animate={{
                height: `${(activeStep / (processSteps.length - 1)) * 100}%`,
              }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              style={{ maxHeight: 'calc(100% - 2.5rem)' }}
            />

            <div className="relative z-10 space-y-10">
              {processSteps.map((step, index) => {
                const Icon = stepIcons[index]
                const isActive = activeStep === index

                return (
                  <motion.article
                    key={step.number}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.35,
                      delay: index * 0.06,
                    }}
                    onClick={() => setActiveStep(index)}
                    onFocus={() => setActiveStep(index)}
                    tabIndex={0}
                    aria-current={isActive ? 'step' : undefined}
                    className="relative grid cursor-pointer grid-cols-[42px_1fr] gap-5 outline-none "
                  >
                    {/* Solid marker */}
                    <motion.div
                      animate={{
                        borderColor: isActive
                          ? 'var(--color-accent)'
                          : 'var(--color-border)',
                        color: isActive
                          ? 'var(--color-accent)'
                          : 'var(--color-muted)',
                      }}
                      transition={{ duration: 0.2 }}
                      className="relative z-20 flex size-10 items-center justify-center border bg-red-500"
                    >
                      <Icon
                        size={19}
                        weight={isActive ? 'bold' : 'regular'}
                        aria-hidden="true"
                      />
                    </motion.div>

                    <div className="pb-1">
                      <span
                        className={[
                          'font-inter text-[11px] tabular-nums tracking-wide transition-colors duration-200',
                          isActive ? 'text-accent' : 'text-muted',
                        ].join(' ')}
                      >
                        STEP {step.number}
                      </span>

                      <h3
                        className={[
                          'mt-2 font-jakarta text-lg font-semibold tracking-tight transition-colors duration-200',
                          isActive ? 'text-accent' : 'text-foreground',
                        ].join(' ')}
                      >
                        {step.title}
                      </h3>

                      <p
                        className={[
                          'mt-3 max-w-md font-inter text-sm leading-7 transition-colors duration-200',
                          isActive ? 'text-foreground-secondary' : 'text-muted',
                        ].join(' ')}
                      >
                        {step.description}
                      </p>
                    </div>
                  </motion.article>
                )
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-14 flex items-center justify-between gap-4 border-t border-border pt-5 lg:mt-20">
          <span className="font-inter text-xs text-muted">
            From idea to launch
          </span>

          <span className="font-inter text-xs tabular-nums text-foreground-secondary">
            {String(activeStep + 1).padStart(2, '0')} /{' '}
            {String(processSteps.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </section>
  )
}
