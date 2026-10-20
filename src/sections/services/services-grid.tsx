
import { Link } from '@tanstack/react-router'
import { motion } from 'motion/react'
import { ArrowUpRight, Check } from '@phosphor-icons/react'

import { services } from '#/data/services'

export function ServicesGrid() {
  return (
    <section className="px-5 pb-24 sm:px-8 sm:pb-32 lg:px-10">
      <div className="mx-auto max-w-content">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: (index % 3) * 0.06,
                  ease: 'easeOut',
                }}
                className={[
                  'group flex min-h-[360px] flex-col',
                  'border-b border-border',
                  'p-7 transition-colors duration-300 sm:p-8 lg:p-9',
                  'hover:bg-background-soft dark:hover:bg-surface-hover',
                  index % 3 !== 2 ? 'lg:border-r' : '',
                  index % 2 === 0 ? 'sm:max-lg:border-r' : '',
                ].join(' ')}
              >
                {/* Card header */}
                <div className="flex items-center justify-between">
                  <span className="font-inter text-xs tabular-nums tracking-wide text-muted">
                    /{service.number}
                  </span>

                  <div className="flex size-11 items-center justify-center rounded-full border border-border transition-colors duration-300 group-hover:border-accent/30 group-hover:bg-accent/5">
                    <Icon
                      size={22}
                      weight="regular"
                      className="text-muted transition-colors duration-300 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Card content */}
                <div className="mt-10">
                  <h2 className="max-w-xs font-jakarta text-xl font-semibold leading-snug tracking-tight transition-colors duration-200 group-hover:text-accent sm:text-2xl">
                    {service.title}
                  </h2>

                  <p className="mt-4 max-w-sm font-inter text-sm leading-7 text-muted">
                    {service.description}
                  </p>
                </div>

                {/* Features */}
                <ul className="mt-7 space-y-3">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 font-inter text-xs leading-5 text-foreground-secondary"
                    >
                      <Check
                        size={15}
                        weight="bold"
                        className="mt-0.5 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Card footer */}
                <div className="mt-auto pt-9">
                  <div className="flex items-center justify-between gap-4 border-t border-border pt-5">
                    <span className="font-inter text-xs leading-5 text-muted">
                      Discuss your needs
                    </span>

                    <Link
                      to="/contact"
                      search={{ service: service.title }}
                      aria-label={`Konsultasi ${service.title}`}
                      className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-all duration-200 hover:border-accent hover:bg-accent hover:text-white"
                    >
                      <ArrowUpRight size={19} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
