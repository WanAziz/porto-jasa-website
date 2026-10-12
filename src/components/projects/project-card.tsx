import { Link } from '@tanstack/react-router'
import type { Project } from '@/types/project'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      to="/projects/$slug"
      params={{ slug: project.slug }}
      className="group block"
    >
      <article
        className="
          overflow-hidden
          rounded-2xl
          border
          border-[var(--color-border)]
          bg-[var(--color-surface)]
          shadow-[var(--shadow-sm)]
          transition-shadow
          duration-300
          group-hover:shadow-[var(--shadow-lg)]
        "
      >
        {/* IMAGE */}
        <div
          className="
            relative
            aspect-[16/10]
            overflow-hidden
            bg-[var(--color-background-soft)]
          "
        >
          <img
            src={project.image}
            alt={project.title}
            className="
              h-full
              w-full
              object-cover
              transition-transform
              duration-700
              ease-out
              group-hover:scale-105
            "
            onError={(event) => {
              event.currentTarget.style.display = 'none'
            }}
          />

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-t
              from-[var(--color-primary)]
              via-transparent
              to-transparent
              opacity-30
            "
          />

          <div className="absolute left-5 top-5">
            <span className="badge">
              {project.category}
            </span>
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-6">
          <div className="mb-3 flex items-center justify-between gap-4">
            <span className="font-inter text-xs font-medium uppercase tracking-wider text-[var(--color-text-muted)]">
              {project.year}
            </span>

            <span
              className="
                text-sm
                text-[var(--color-text-muted)]
                transition-colors
                duration-200
                group-hover:text-[var(--color-accent)]
              "
            >
              View project →
            </span>
          </div>

          <h3
            className="
              font-jakarta
              text-2xl
              font-bold
              tracking-tight
              text-[var(--color-text)]
            "
          >
            {project.title}
          </h3>

          <p
            className="
              mt-3
              line-clamp-2
              font-inter
              text-sm
              leading-7
              text-[var(--color-text-muted)]
            "
          >
            {project.shortDescription}
          </p>
        </div>
      </article>
    </Link>
  )
}