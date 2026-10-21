
import {
  createFileRoute,
  Outlet,
  useRouterState,
} from '@tanstack/react-router'
import {
  AnimatePresence,
  LayoutGroup,
  motion,
} from 'motion/react'

import { ProjectCard } from '@/components/projects/project-card'
import { projects } from '@/data/projects'

const ENTER_EASE = [0.16, 1, 0.3, 1] as const
const EXIT_EASE = [0.7, 0, 0.84, 0] as const

const MODAL_DURATION = 0.55

// Container: mengatur urutan animasi child.
const staggerVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.08,
      staggerChildren: 0.12,
    },
  },
}

// Elemen: fade + gerakan pendek dari bawah.
const fadeUpVariants = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: ENTER_EASE,
    },
  },
}

// Gambar: sedikit scale saat pertama kali muncul.
const imageVariants = {
  hidden: {
    opacity: 0,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.85,
      ease: ENTER_EASE,
    },
  },
}

export const Route = createFileRoute('/projects')({
  component: ProjectsPage,

  head: () => ({
    meta: [
      { title: 'Projects — Web Development & UI/UX Design Portfolio' },
      {
        name: 'description',
        content:
          'Jelajahi kumpulan proyek desain website, slicing Figma ke kode, dan pengembangan aplikasi web interaktif yang telah kami kerjakan.',
      },
    ],
  }),
})

function ProjectsPage() {
  const isModalOpen = useRouterState({
    select: (state) =>
      state.location.pathname.startsWith('/projects/'),
  })

  const isStatic = projects.length <= 1

  function renderCards(copyIndex: number) {
    return projects.map((project, index) => (
      <motion.div
        key={`${project.slug}-${copyIndex}`}
        className="project-marquee-item"
        initial={
          copyIndex === 0
            ? {
                opacity: 0,
                y: 24,
                scale: 0.985,
              }
            : false
        }
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.65,
          ease: ENTER_EASE,
          delay:
            copyIndex === 0
              ? 0.25 + Math.min(index * 0.09, 0.45)
              : 0,
        }}
      >
        <ProjectCard project={project} />
      </motion.div>
    ))
  }

  return (
    <LayoutGroup id="projects-gallery">
      <div
        className={[
          'min-h-screen bg-background text-foreground',
          'transition-colors duration-300',
          isModalOpen ? 'projects-modal-open' : '',
        ].join(' ')}
      >
        {/* Background page and modal transition */}
        <motion.div
          animate={{
            scale: isModalOpen ? 0.985 : 1,
            filter: isModalOpen ? 'blur(3px)' : 'blur(0px)',
          }}
          transition={{
            duration: MODAL_DURATION,
            ease: isModalOpen ? ENTER_EASE : EXIT_EASE,
          }}
          style={{ transformOrigin: 'center top' }}
          className="min-h-screen"
        >
          {/* Hero */}
          <section className="px-5 pb-12 pt-24 sm:px-8 sm:pb-16 sm:pt-32 lg:px-10 lg:pt-36">
            <motion.div
              className="mx-auto w-full max-w-content"
              variants={staggerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Main heading */}
              <motion.h1
                variants={fadeUpVariants}
                className="mt-7 max-w-4xl font-jakarta text-4xl font-semibold leading-[1.1] tracking-[-0.045em] text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
              >
                Projects that turn ideas into{' '}
                <span className="text-accent">
                  digital experiences.
                </span>
              </motion.h1>

              {/* Description */}
              <motion.p
                variants={fadeUpVariants}
                className="mt-6 max-w-2xl font-inter text-sm leading-7 text-muted sm:text-base sm:leading-8"
              >
                Kumpulan website dan digital experience yang dirancang
                dengan pendekatan visual modern, desain responsif,
                dan fokus pada pengalaman pengguna.
              </motion.p>
            </motion.div>
          </section>

          {/* Project gallery */}
          <section className="overflow-hidden pb-24 sm:pb-32">
            <div
              className={[
                'project-marquee relative left-1/2 w-screen -translate-x-1/2',
                isStatic ? 'project-marquee--static' : '',
              ].join(' ')}
              role="region"
              aria-label="Project carousel"
            >
              <div
                className={[
                  'project-marquee-track',
                  isStatic ? 'project-marquee-track--static' : '',
                ].join(' ')}
              >
                {/* Original cards: animate on first load */}
                <div className="project-marquee-group">
                  {renderCards(0)}
                </div>

                {/* Duplicate cards: seamless marquee loop */}
                {!isStatic && (
                  <div
                    className="project-marquee-group"
                    aria-hidden="true"
                    inert
                  >
                    {renderCards(1)}
                  </div>
                )}
              </div>
            </div>
          </section>
        </motion.div>

        {/* Intercepting modal route */}
        <AnimatePresence mode="sync">
          <Outlet />
        </AnimatePresence>
      </div>
    </LayoutGroup>
  )
}
