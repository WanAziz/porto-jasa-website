
import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from '@phosphor-icons/react'
import type { Project } from '@/types/project'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      to="/projects/$slug"
      params={{ slug: project.slug }}
      aria-label={`Lihat proyek ${project.title}`}
      className="group relative block aspect-[4/5] w-full overflow-hidden bg-background-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      {/* Full-bleed image */}
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
        onError={(event) => {
          event.currentTarget.style.opacity = '0'
        }}
      />

      {/* Gradient khusus bagian bawah */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[75%] bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300 group-hover:from-black/95"
      />

      {/* Subtle image overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10"
      />

      {/* Project category */}
      <div className="absolute left-5 top-5 z-10 sm:left-6 sm:top-6">
        <span className="font-inter text-[10px] font-medium uppercase tracking-[0.16em] text-white/90 sm:text-xs">
          {project.category}
        </span>
      </div>

      {/* Project information */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-5 text-left sm:p-6 lg:p-7">
        <div className="mb-3 flex items-center justify-between gap-4">
          <span className="font-inter text-[10px] font-medium uppercase tracking-[0.18em] text-white/65 sm:text-xs">
            Selected Work
          </span>

          <span className="font-inter text-xs tabular-nums text-white/65">
            {project.year}
          </span>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-jakarta text-xl font-semibold leading-tight tracking-tight text-white sm:text-2xl lg:text-3xl">
              {project.title}
            </h3>

            <p className="mt-2 line-clamp-2 max-w-md font-inter text-xs leading-6 text-white/75 sm:text-sm">
              {project.shortDescription}
            </p>
          </div>

          {/* Minimal arrow */}
          <span
            aria-hidden="true"
            className="mb-1 flex shrink-0 items-center justify-center text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
          >
            <ArrowUpRight
              size={25}
              weight="regular"
            />
          </span>
        </div>

        {/* Hover indicator */}
        <div className="mt-5 h-px w-full origin-left scale-x-0 bg-white/80 transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none" />
      </div>
    </Link>
  )
}