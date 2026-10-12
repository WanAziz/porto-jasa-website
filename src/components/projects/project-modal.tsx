import { useEffect } from 'react'
import { useRouter } from '@tanstack/react-router'
import { motion } from 'motion/react'

import type { Project } from '@/types/project'

interface ProjectModalProps {
  project: Project
}

const MODAL_DURATION = 1

const OPEN_EASE = [0.567890, 1, 0.5, 1] as const
const CLOSE_EASE = [0.7, 0, 0.84, 0] as const

export function ProjectModal({
  project,
}: ProjectModalProps) {
  const router = useRouter()

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        router.history.back()
      }
    }

    document.addEventListener(
      'keydown',
      handleKeyDown,
    )

    const previousOverflow =
      document.body.style.overflow

    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener(
        'keydown',
        handleKeyDown,
      )

      document.body.style.overflow =
        previousOverflow
    }
  }, [router])

  const handleClose = () => {
    router.history.back()
  }

  return (
    <>
      {/* =================================================
          BACKDROP
      ================================================= */}
      <motion.button
        type="button"
        aria-label="Close project preview"
        onClick={handleClose}
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        exit={{
          opacity: 0,
        }}
        transition={{
          duration: MODAL_DURATION,
          ease: OPEN_EASE,
        }}
        className="
          fixed
          inset-0
          z-40

          cursor-pointer

          bg-black/60
          backdrop-blur-sm
        "
      />

      {/* =================================================
          MODAL
      ================================================= */}
      <motion.section
        initial={{
          y: '100%',
        }}
        animate={{
          y: 0,
        }}
        exit={{
          y: '100%',
        }}
        transition={{
          duration: MODAL_DURATION,
          ease: OPEN_EASE,
        }}
        onClick={(event) => {
          event.stopPropagation()
        }}
        className="
          fixed
          inset-x-0
          bottom-0
          z-50

          h-[92vh]

          overflow-y-auto
          overflow-x-hidden

          rounded-t-3xl

          border
          border-b-0
          border-[var(--color-border)]

          bg-[var(--color-surface)]

          shadow-2xl

          overscroll-contain

          will-change-transform
        "
      >
        {/* =================================================
            HEADER
        ================================================= */}
        <div
          className="
            sticky
            top-0
            z-20

            flex
            items-center
            justify-between

            border-b
            border-[var(--color-border)]

            bg-[var(--color-surface)]/90

            px-5
            py-4

            backdrop-blur-xl

            md:px-8
          "
        >
          <div className="flex items-center gap-3">
            <span
              className="
                h-2
                w-2
                rounded-full
                bg-[var(--color-accent)]
              "
            />

            <span
              className="
                font-inter
                text-xs
                font-semibold
                uppercase
                tracking-[0.18em]
                text-[var(--color-text-muted)]
              "
            >
              Project Preview
            </span>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close"
            className="
              group
              flex
              h-10
              w-10
              items-center
              justify-center

              rounded-full

              border
              border-[var(--color-border)]

              bg-[var(--color-surface)]

              text-[var(--color-text-muted)]

              transition-all
              duration-200

              hover:border-[var(--color-accent)]
              hover:bg-[var(--color-accent-light)]
              hover:text-[var(--color-accent)]
            "
          >
            <span
              className="
                text-lg
                leading-none

                transition-transform
                duration-200

                group-hover:rotate-90
              "
            >
              ×
            </span>
          </button>
        </div>

        {/* =================================================
            CONTENT
        ================================================= */}
        <div
          className="
            mx-auto
            max-w-7xl

            px-5
            pb-20
            pt-8

            md:px-8
            md:pt-12
          "
        >
          {/* HERO IMAGE */}
          <div
            className="
              relative
              overflow-hidden

              rounded-2xl

              bg-[var(--color-background-soft)]

              md:rounded-3xl
            "
          >
            <div
              className="
                aspect-[16/9]
                md:aspect-[21/9]
              "
            >
              <img
                src={project.image}
                alt={project.title}
                className="
                  h-full
                  w-full
                  object-cover
                "
                onError={(event) => {
                  event.currentTarget.style.display =
                    'none'
                }}
              />
            </div>

            <div
              className="
                absolute
                inset-0

                bg-gradient-to-t
                from-black/50
                via-transparent
                to-transparent
              "
            />

            <div
              className="
                absolute
                bottom-5
                left-5

                md:bottom-8
                md:left-8
              "
            >
              <span
                className="
                  inline-flex
                  rounded-full

                  bg-white/15

                  px-4
                  py-2

                  font-inter
                  text-xs
                  font-medium
                  text-white

                  backdrop-blur-md
                "
              >
                {project.category}
              </span>
            </div>
          </div>

          {/* MAIN */}
          <div
            className="
              mt-10

              grid
              gap-10

              lg:grid-cols-[1.5fr_0.5fr]
            "
          >
            <div>
              <div
                className="
                  mb-5
                  flex
                  flex-wrap
                  items-center
                  gap-3

                  font-inter
                  text-xs
                  font-medium
                  uppercase
                  tracking-wider

                  text-[var(--color-text-muted)]
                "
              >
                <span>{project.year}</span>

                <span className="text-[var(--color-border-strong)]">
                  /
                </span>

                <span>{project.role}</span>
              </div>

              <h1
                className="
                  font-jakarta

                  text-4xl
                  font-extrabold

                  tracking-[-0.04em]

                  text-[var(--color-text)]

                  sm:text-5xl
                  md:text-6xl
                "
              >
                {project.title}
              </h1>

              <p
                className="
                  mt-6
                  max-w-3xl

                  font-inter
                  text-base
                  leading-8

                  text-[var(--color-text-muted)]

                  md:text-lg
                "
              >
                {project.description}
              </p>
            </div>

            {/* SERVICES + TECHNOLOGIES */}
            <div className="space-y-8">
              <div>
                <h2
                  className="
                    mb-4

                    font-jakarta
                    text-sm
                    font-bold
                    uppercase
                    tracking-wider

                    text-[var(--color-text)]
                  "
                >
                  Services
                </h2>

                <div className="flex flex-wrap gap-2">
                  {project.services.map(
                    (service) => (
                      <span
                        key={service}
                        className="
                          rounded-full
                          border
                          border-[var(--color-border)]

                          px-3
                          py-2

                          font-inter
                          text-xs

                          text-[var(--color-text-muted)]
                        "
                      >
                        {service}
                      </span>
                    ),
                  )}
                </div>
              </div>

              <div>
                <h2
                  className="
                    mb-4

                    font-jakarta
                    text-sm
                    font-bold
                    uppercase
                    tracking-wider

                    text-[var(--color-text)]
                  "
                >
                  Technologies
                </h2>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map(
                    (technology) => (
                      <span
                        key={technology}
                        className="
                          rounded-full

                          bg-[var(--color-accent-light)]

                          px-3
                          py-2

                          font-inter
                          text-xs
                          font-medium

                          text-[var(--color-accent)]
                        "
                      >
                        {technology}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* RESULT */}
          <div
            className="
              mt-16

              border-t
              border-[var(--color-border)]

              pt-10
            "
          >
            <div
              className="
                grid
                gap-10

                md:grid-cols-[0.5fr_1.5fr]
              "
            >
              <div>
                <p
                  className="
                    font-inter
                    text-xs
                    font-semibold
                    uppercase
                    tracking-[0.18em]

                    text-[var(--color-accent)]
                  "
                >
                  Outcome
                </p>

                <h2
                  className="
                    mt-3

                    font-jakarta
                    text-2xl
                    font-bold

                    text-[var(--color-text)]
                  "
                >
                  What was delivered
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {project.results.map(
                  (result, index) => (
                    <div
                      key={result}
                      className="
                        rounded-2xl

                        border
                        border-[var(--color-border)]

                        bg-[var(--color-background)]

                        p-5
                      "
                    >
                      <span
                        className="
                          font-inter
                          text-xs
                          font-semibold

                          text-[var(--color-accent)]
                        "
                      >
                        0{index + 1}
                      </span>

                      <p
                        className="
                          mt-3

                          font-inter
                          text-sm
                          leading-6

                          text-[var(--color-text-secondary)]
                        "
                      >
                        {result}
                      </p>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16">
            <div
              className="
                overflow-hidden
                rounded-3xl

                bg-[var(--color-primary)]

                p-8

                md:p-12
              "
            >
              <div className="max-w-2xl">
                <p
                  className="
                    font-inter
                    text-xs
                    font-semibold
                    uppercase
                    tracking-[0.18em]

                    text-[var(--color-accent)]
                  "
                >
                  Interested?
                </p>

                <h2
                  className="
                    mt-4

                    font-jakarta
                    text-3xl
                    font-bold
                    tracking-tight

                    text-white

                    md:text-4xl
                  "
                >
                  Let&apos;s build something great.
                </h2>

                <p
                  className="
                    mt-4
                    max-w-xl

                    font-inter
                    text-sm
                    leading-7

                    text-white/60
                  "
                >
                  Punya project website atau kebutuhan
                  design? Mari diskusikan ide dan
                  kebutuhanmu.
                </p>

                <button
                  type="button"
                  className="
                    mt-7

                    inline-flex
                    items-center

                    rounded-xl

                    bg-[var(--color-accent)]

                    px-5
                    py-3

                    font-inter
                    text-sm
                    font-semibold
                    text-white

                    transition-all
                    duration-200

                    hover:-translate-y-0.5
                    hover:bg-[var(--color-accent-hover)]
                  "
                >
                  Start a project →
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </>
  )
}