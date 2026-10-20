import { createFileRoute } from '@tanstack/react-router'

import { ServicesHero } from '@/sections/services/services-hero'
import { ServicesGrid } from '@/sections/services/services-grid'
import { TechnologyStack } from '@/sections/services/technology-stack'
import { WorkProcess } from '@/sections/services/work-process'

export const Route = createFileRoute('/services')({
  component: ServicesPage,

  head: () => ({
    meta: [
      { title: 'Services — Website Design & Development' },
      {
        name: 'description',
        content:
          'Layanan desain website, frontend development, slicing Figma, optimasi responsif, dan pengembangan aplikasi web.',
      },
    ],
  }),
})

function ServicesPage() {
  return (
    <main className="overflow-hidden bg-background text-foreground transition-colors duration-300">
      <ServicesHero />
      <ServicesGrid />
      <TechnologyStack />
      <WorkProcess />
    </main>
  )
}