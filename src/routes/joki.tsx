import { createFileRoute } from '@tanstack/react-router'

import { JokiHero } from '@/sections/joki/joki-hero'
import { JokiFeatures } from '@/sections/joki/joki-features'
import { JokiGallery } from '@/sections/joki/joki-gallery'

export const Route = createFileRoute('/joki')({
  component: JokiPage,

  head: () => ({
    meta: [
      { title: 'Joki — Creative Gallery & Inspiration' },
      {
        name: 'description',
        content:
          'Jelajahi koleksi visual, desain, dan berbagai inspirasi kreatif.',
      },
    ],
  }),
})

function JokiPage() {
  return (
    <main
      id="top"
      className="min-h-screen overflow-hidden bg-[#fffefa] text-[#202017]"
    >
      <JokiHero />
      <JokiFeatures />
      <JokiGallery />
    </main>
  )
}