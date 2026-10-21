
import { motion } from 'motion/react'
import { ArrowUpRight } from '@phosphor-icons/react'

import { contactCards } from '@/data/contact'

const ENTER_EASE = [0.16, 1, 0.3, 1] as const

export function ContactMethods() {
  return (
    <section className="mt-24">
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4 lg:gap-4">
        {contactCards.map((card, index) => {
          const Icon = card.icon

          return (
            <motion.a
              key={card.title}
              href={card.href}
              target={card.external ? '_blank' : undefined}
              rel={card.external ? 'noreferrer' : undefined}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: ENTER_EASE,
              }}
              className="group flex min-h-44 flex-col justify-between bg-background-soft p-5 transition-colors hover:bg-accent-light sm:p-6"
            >
              <div className="flex items-start justify-between">
                <Icon
                  size={24}
                  weight="regular"
                  className="text-foreground-secondary transition-colors group-hover:text-accent"
                />

                <ArrowUpRight
                  size={18}
                  className="text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                />
              </div>

              <div className="mt-8">
                <h2 className="text-sm font-semibold text-foreground">
                  {card.title}
                </h2>

                <p className="mt-2 text-xs leading-5 text-muted">
                  {card.description}
                </p>
              </div>
            </motion.a>
          )
        })}
      </div>
    </section>
  )
}
