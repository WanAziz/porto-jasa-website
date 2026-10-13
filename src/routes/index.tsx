
import { lazy } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { HeroSection } from '#/sections/home/hero-section'
import { DeferredSection } from '#/components/shared/deferred-section'

const ServiceStrip = lazy(() =>
  import('#/sections/home/service-strip').then((m) => ({
    default: m.ServiceStrip,
  })),
)

const FeaturedProjects = lazy(() =>
  import('#/sections/home/featured-projects').then((m) => ({
    default: m.FeaturedProjects,
  })),
)

const ServicesAndProcessSection = lazy(() =>
  import('#/sections/home/services-and-process-section').then((m) => ({
    default: m.ServicesAndProcessSection,
  })),
)

const ServicesList = lazy(() =>
  import('#/sections/home/service-list').then((m) => ({
    default: m.ServicesList,
  })),
)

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
    <div className="overflow-hidden bg-background text-foreground">
      {/* Prioritas render pertama */}
      <HeroSection />

      {/* Section berikutnya dimuat mendekati viewport */}
      <DeferredSection minHeight="10rem">
        <ServiceStrip />
      </DeferredSection>

      <DeferredSection minHeight="38rem">
        <FeaturedProjects />
      </DeferredSection>

      <DeferredSection minHeight="38rem">
        <ServicesAndProcessSection />
      </DeferredSection>

      <DeferredSection minHeight="38rem">
        <ServicesList />
      </DeferredSection>
    </div>
  )
}