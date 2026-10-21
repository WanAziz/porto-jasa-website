
import { createFileRoute } from '@tanstack/react-router'

import { ContactHero } from '@/sections/contact/contact-hero'
import { ContactMethods } from '@/sections/contact/contact-methods'
import { ProjectInquiry } from '@/sections/contact/project-inquiry'

export const Route = createFileRoute('/contact')({
  component: ContactPage,

  head: () => ({
    meta: [
      {
        title: 'Contact — Web Development & UI/UX Design Portfolio',
      },
      {
        name: 'description',
        content:
          'Hubungi kami untuk konsultasi desain website, UI/UX, landing page, dan pengembangan aplikasi web.',
      },
    ],
  }),
})

function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-[75rem] px-5 pb-14 pt-24 sm:px-8 sm:pb-20 sm:pt-32 lg:px-10 lg:pt-36">
      <ContactHero />
      <ContactMethods />
      <ProjectInquiry />
    </main>
  )
}
