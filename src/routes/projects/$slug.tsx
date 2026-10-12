import { createFileRoute } from '@tanstack/react-router'
import { ProjectModal } from '@/components/projects/project-modal'
import { getProjectBySlug } from '@/data/projects'

export const Route = createFileRoute('/projects/$slug')({
  loader: async ({ params }) => {
    const project = await getProjectBySlug(params.slug)

    if (!project) {
      throw new Error('Project not found')
    }

    return {
      project,
    }
  },

  component: ProjectDetailRoute,
})

function ProjectDetailRoute() {
  const { project } = Route.useLoaderData()

  return <ProjectModal project={project} />
}