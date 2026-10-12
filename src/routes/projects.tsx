import { createFileRoute, Outlet, useRouterState } from '@tanstack/react-router'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'

import { ProjectCard } from '@/components/projects/project-card'
import { projects } from '@/data/projects'

const ENTER_EASE = [0.16, 1, 0.3, 1] as const
const EXIT_EASE = [0.7, 0, 0.84, 0] as const

const MODAL_DURATION = 0.55

export const Route = createFileRoute('/projects')({
  component: ProjectsPage,
})

function ProjectsPage() {
  const isModalOpen = useRouterState({
    select: (state) =>
      state.location.pathname.startsWith('/projects/'),
  })

  return (
    <LayoutGroup id="projects-gallery">
      <div className="min-h-screen bg-[var(--color-background)]">
        {/* =========================================
            BACKGROUND PAGE
        ========================================= */}
        <motion.div
          animate={{
            scale: isModalOpen ? 0.985 : 1,
            filter: isModalOpen
              ? 'blur(3px)'
              : 'blur(0px)',
          }}
          transition={{
            duration: MODAL_DURATION,
            ease: isModalOpen
              ? ENTER_EASE
              : EXIT_EASE,
          }}
          style={{
            transformOrigin: 'center top',
          }}
          className="min-h-screen will-change-transform"
        >
          {/* HERO */}
          <section className="section-lg">
            <div className="container-main">
              <div className="section-heading">
                <span className="badge">
                  Selected Work
                </span>

                <h1 className="section-title mt-5">
                  Projects that turn ideas
                  <span className="text-[var(--color-accent)]">
                    {' '}
                    into digital experiences.
                  </span>
                </h1>

                <p className="section-description max-w-2xl">
                  Kumpulan website dan digital experience
                  yang saya desain dan kembangkan dengan
                  pendekatan visual yang modern, responsive,
                  dan berorientasi pada pengalaman pengguna.
                </p>
              </div>
            </div>
          </section>

          {/* PROJECT GRID */}
          <section className="pb-24">
            <div className="container-main">
              <div
                className="
                  grid
                  gap-6
                  sm:grid-cols-2
                  lg:grid-cols-2
                "
              >
                {projects.map((project) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                  />
                ))}
              </div>
            </div>
          </section>
        </motion.div>

        {/* =========================================
            MODAL ROUTE
        ========================================= */}
        <AnimatePresence mode="sync">
          <Outlet />
        </AnimatePresence>
      </div>
    </LayoutGroup>
  )
}