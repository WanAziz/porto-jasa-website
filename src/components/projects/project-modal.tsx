
import { useEffect } from 'react'
import { useRouter } from '@tanstack/react-router'
import { motion } from 'motion/react'
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowUpRight,
  X,
} from '@phosphor-icons/react'

import type { Project } from '@/types/project'

interface ProjectModalProps {
  project: Project
}

const MODAL_DURATION = 0.65

const OPEN_EASE = [0.16, 1, 0.3, 1] as const
const CLOSE_EASE = [0.7, 0, 0.84, 0] as const

export function ProjectModal({ project }: ProjectModalProps) {
  const router = useRouter()

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        router.history.back()
      }
    }

    const previousOverflow = document.body.style.overflow

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [router])

  const handleClose = () => {
    router.history.back()
  }

  return (
    <>
      {/* BACKDROP */}
      <motion.button
        type="button"
        aria-label="Close project preview"
        onClick={handleClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{
          duration: MODAL_DURATION,
          ease: OPEN_EASE,
        }}
        className="fixed inset-0 z-40 cursor-pointer bg-black/45 backdrop-blur-[3px]"
      />

      {/* MODAL */}
      <motion.section
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{
          duration: MODAL_DURATION,
          ease: CLOSE_EASE,
        }}
        onClick={(event) => event.stopPropagation()}
        className="fixed inset-x-0 bottom-0 z-50 h-[94dvh] overflow-x-hidden overflow-y-auto overscroll-contain bg-surface text-foreground shadow-2xl sm:inset-x-3 sm:bottom-3 sm:h-[92dvh] lg:inset-x-6 lg:bottom-6"
      >
        {/* HEADER */}
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-border bg-surface/95 px-5 backdrop-blur-xl sm:px-8 lg:px-12">
          <div className="flex items-center gap-3">
            <span className="size-2 bg-accent" />

            <span className="font-inter text-[10px] font-semibold uppercase tracking-[0.2em] text-muted sm:text-xs">
              Selected work
            </span>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close project preview"
            className="group inline-flex items-center gap-3 py-2 text-xs font-medium text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <span className="hidden sm:inline"></span>
            <X
              size={22}
              weight="light"
              className="transition-transform duration-300 group-hover:rotate-90"
            />
          </button>
        </header>

        {/* CONTENT */}
        <div className="mx-auto max-w-[1440px] px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12 lg:px-12 lg:pb-20 lg:pt-16">
          {/* PROJECT INTRO */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.12,
              ease: OPEN_EASE,
            }}
            className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12"
          >
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-inter text-[10px] font-medium uppercase tracking-[0.16em] text-muted sm:text-xs">
                <span>{project.category}</span>
                <span className="text-accent">/</span>
                <span>{project.year}</span>
              </div>

              <h1
                id="project-title"
                className="max-w-5xl font-jakarta text-4xl font-semibold leading-[1.05] tracking-[-0.055em] text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
              >
                {project.title}
              </h1>

              <p className="mt-6 max-w-2xl font-inter text-sm leading-7 text-muted sm:text-base sm:leading-8">
                {project.description}
              </p>
            </div>

            <div className="flex items-center gap-3 lg:pb-2">
              <span className="text-xs text-muted">
                Project details
              </span>
              <ArrowDownRight
                size={19}
                className="text-accent"
              />
            </div>
          </motion.div>

          {/* HERO IMAGE */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.2,
              ease: OPEN_EASE,
            }}
            className="mt-10 overflow-hidden bg-background-soft sm:mt-14 lg:mt-16"
          >
            <div className="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[2/1]">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover"
                fetchPriority="high"
                onError={(event) => {
                  event.currentTarget.style.visibility = 'hidden'
                }}
              />
            </div>
          </motion.div>

          {/* PROJECT INFORMATION */}
          <section className="mt-16 grid gap-12 sm:mt-20 lg:mt-28 lg:grid-cols-12 lg:gap-12">
            {/* Section label */}
            <div className="lg:col-span-3">
              <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.2em] text-accent sm:text-xs">
                01 — Overview
              </p>

              <h2 className="mt-4 font-jakarta text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                The project
              </h2>
            </div>

            {/* Description and metadata */}
            <div className="lg:col-span-9">
              <p className="max-w-3xl font-inter text-base leading-8 text-foreground-secondary sm:text-lg sm:leading-9">
                {project.description}
              </p>

              <div className="mt-10 grid gap-8 border-t border-border pt-7 sm:grid-cols-2">
                <div>
                  <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                    Role
                  </p>

                  <p className="mt-3 font-jakarta text-sm font-medium text-foreground sm:text-base">
                    {project.role}
                  </p>
                </div>

                <div>
                  <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                    Year
                  </p>

                  <p className="mt-3 font-jakarta text-sm font-medium text-foreground sm:text-base">
                    {project.year}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SERVICES & TECHNOLOGIES */}
          <section className="mt-16 grid gap-12 border-t border-border pt-10 sm:mt-20 sm:pt-12 lg:mt-28 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-3">
              <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.2em] text-accent sm:text-xs">
                02 — Expertise
              </p>

              <h2 className="mt-4 font-jakarta text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                What I do
              </h2>
            </div>

            <div className="space-y-10 lg:col-span-9">
              <div>
                <h3 className="mb-5 font-inter text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                  Services
                </h3>

                <div className="flex flex-wrap gap-x-6 gap-y-3">
                  {project.services.map((service, index) => (
                    <span
                      key={service}
                      className="flex items-center gap-3 py-1 font-jakarta text-sm font-medium text-foreground sm:text-base"
                    >
                      <span className="font-inter text-[10px] text-accent">
                        0{index + 1}
                      </span>
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-border pt-8">
                <h3 className="mb-5 font-inter text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                  Technologies
                </h3>

                <div className="flex flex-wrap gap-x-6 gap-y-3">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="font-inter text-sm text-foreground-secondary"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* OUTCOME */}
          <section className="mt-16 grid gap-12 border-t border-border pt-10 sm:mt-20 sm:pt-12 lg:mt-28 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-3">
              <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.2em] text-accent sm:text-xs">
                03 — Outcome
              </p>

              <h2 className="mt-4 font-jakarta text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                What was delivered
              </h2>
            </div>

            <div className="lg:col-span-9">
              <div className="grid sm:grid-cols-2">
                {project.results.map((result, index) => (
                  <div
                    key={result}
                    className="border-t border-border py-6 sm:pr-8"
                  >
                    <span className="font-inter text-xs font-medium text-accent">
                      0{index + 1}
                    </span>

                    <p className="mt-3 max-w-md font-inter text-sm leading-7 text-foreground-secondary sm:text-base">
                      {result}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="mt-16 bg-primary px-6 py-10 text-white sm:mt-24 sm:px-10 sm:py-14 lg:mt-32 lg:px-16 lg:py-16">
            <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60 sm:text-xs">
                  Have a project in mind?
                </p>

                <h2 className="mt-5 font-jakarta text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                  Let&apos;s create something meaningful.
                </h2>

                <p className="mt-4 max-w-xl font-inter text-sm leading-7 text-white/65">
                  Punya ide atau kebutuhan website? Mari
                  diskusikan solusi digital yang sesuai dengan
                  tujuan bisnismu.
                </p>
              </div>

              <a
                href="/contact"
                onClick={(event) => {
                  event.preventDefault()
                  void router.navigate({ to: '/contact' })
                }}
                className="inline-flex w-fit shrink-0 items-center gap-4 border-b border-white/40 pb-3 font-inter text-sm font-medium text-white transition-colors hover:border-white hover:text-white/75"
              >
                Start a project
                <ArrowUpRight size={19} />
              </a>
            </div>
          </section>
        </div>
      </motion.section>
    </>
  )
}
