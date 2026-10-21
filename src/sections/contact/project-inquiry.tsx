
import { useState, type FormEvent } from 'react'
import {
  ArrowUpRight,
  EnvelopeSimple,
  WhatsappLogo,
  PaperPlaneTilt,
} from '@phosphor-icons/react'

import {
  CONTACT_EMAIL,
  CONTACT_WHATSAPP,
  projectTypes,
} from '@/data/contact'

import type { ProjectInquiryValues } from '@/types/contact'

const inputClass =
  'w-full border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none transition placeholder:text-subtle focus:border-accent focus:ring-2 focus:ring-accent/10'

export function ProjectInquiry() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = event.currentTarget
    const data = new FormData(form)

    const values: ProjectInquiryValues = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      type: String(data.get('type') ?? '') as ProjectInquiryValues['type'],
      details: String(data.get('details') ?? ''),
    }

    const subject = encodeURIComponent(
      `Project inquiry — ${values.type}`,
    )

    const body = encodeURIComponent(
      `Nama: ${values.name}\n` +
        `Email: ${values.email}\n` +
        `Jenis proyek: ${values.type}\n\n` +
        `Detail proyek:\n${values.details}`,
    )

    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`

    setSubmitted(true)
  }

  return (
    <section
      id="project-form"
      className="mt-24 scroll-mt-10 border-t border-border pt-12 sm:mt-32 sm:pt-16"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Form introduction */}
        <div className="lg:col-span-4">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-accent">
            Project inquiry
          </p>

          <h2 className="max-w-sm text-3xl font-semibold leading-tight tracking-[-0.045em] text-foreground sm:text-4xl">
            Tell me about your next project.
          </h2>

          <p className="mt-5 max-w-sm text-sm leading-7 text-muted">
            Tidak perlu menyiapkan brief yang sempurna.
            Ceritakan ide, tujuan, dan kebutuhanmu untuk menentukan
            langkah selanjutnya.
          </p>

          <div className="mt-10 border-t border-border pt-5 hidden md:block">
            {CONTACT_WHATSAPP && (
              <a
                href={`https://wa.me/${CONTACT_WHATSAPP}`}
                target="_blank"
                rel="noreferrer"
                className="mt-4 flex items-center gap-2 text-sm font-medium text-foreground transition hover:text-accent"
              >
                <WhatsappLogo size={19} />
                Chat on WhatsApp
                <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </div>

        {/* Form panel */}
        <div className="bg-background-soft p-5 sm:p-8 lg:col-span-8 lg:p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Nama <span className="text-accent">*</span>
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Nama kamu"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Email <span className="text-accent">*</span>
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="email@domain.com"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="type"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                Jenis proyek <span className="text-accent">*</span>
              </label>

              <select
                id="type"
                name="type"
                required
                defaultValue=""
                className={inputClass}
              >
                <option value="" disabled>
                  Pilih jenis proyek
                </option>

                {projectTypes.map((project) => (
                  <option
                    key={project.value}
                    value={project.value}
                  >
                    {project.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="details"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                Detail proyek <span className="text-accent">*</span>
              </label>

              <textarea
                id="details"
                name="details"
                required
                minLength={10}
                rows={5}
                placeholder="Ceritakan ide, tujuan, fitur, atau referensi website yang kamu suka..."
                className={`${inputClass} resize-y leading-6`}
              />
            </div>

            <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">

              <button
                type="submit"
                className="inline-flex shrink-0 items-center justify-center gap-2 bg-primary px-6 py-3.5 text-sm font-medium text-inverse transition hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-accent/40"
              >
                {submitted ? 'Open email again' : 'Send inquiry'}
                <PaperPlaneTilt size={17} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
