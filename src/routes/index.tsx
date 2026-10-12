import { createFileRoute } from '@tanstack/react-router'
import { HeroSection } from '#/sections/home/hero-section'
import { ServiceStrip } from '#/sections/home/service-strip'
import { FeaturedProjects } from '#/sections/home/featured-projects'

import { ServicesList } from '#/sections/home/service-list'
import { ServicesAndProcessSection } from '#/sections/home/services-and-process-section'

export const Route = createFileRoute('/')({
  component: HomePage,
  head: () => ({
    meta: [
      { title: 'Studio — Web Design & Development' },
      {
        name: 'description',
        content:
          'Website design and development for brands and businesses ready to grow.',
      },
    ],
  }),
})

function HomePage() {
  return (
    <main className="overflow-hidden bg-background text-foreground">
      <HeroSection />
      <ServiceStrip />
      <FeaturedProjects />
      <ServicesAndProcessSection />
      <ServicesList />
    </main>
  )
}
