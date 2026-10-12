import { useState, type ElementType } from 'react'
import { motion } from 'framer-motion'
import {
  Wrench,
  Palette,
  Code,
  GraduationCap,
  DeviceMobile,
  FigmaLogo,
  ArrowRight,
} from '@phosphor-icons/react'
import { SectionHeading } from '../../components/shared/section-heading'

type ServiceItem = {
  id: string
  title: string
  description: string
  icon: ElementType
  placeholderBudget: string
}

const servicesData: ServiceItem[] = [
  {
    id: 'fix-bug',
    title: 'Fix Bug & Logika Program',
    description:
      'Debugging dan perbaikan alur logika untuk memastikan aplikasi berjalan sebagaimana mestinya.',
    icon: Wrench,
    placeholderBudget: '500.000',
  },
  {
    id: 'slicing-design',
    title: 'Slicing Design',
    description:
      'Mengubah desain Figma menjadi implementasi website yang presisi, rapi, dan responsif.',
    icon: Palette,
    placeholderBudget: '500.000',
  },
  {
    id: 'frontend-dev',
    title: 'Frontend Development',
    description:
      'Membangun antarmuka website modern dengan fokus pada visual, performa, dan pengalaman pengguna.',
    icon: Code,
    placeholderBudget: '500.000',
  },
  {
    id: 'tugas-web',
    title: 'Tugas Web',
    description:
      'Pendampingan proyek website, implementasi fitur, dan kebutuhan coding untuk pembelajaran.',
    icon: GraduationCap,
    placeholderBudget: '500.000',
  },
  {
    id: 'optimasi-responsive',
    title: 'Responsive Optimization',
    description:
      'Mengoptimalkan tampilan website agar konsisten di perangkat mobile, tablet, dan desktop.',
    icon: DeviceMobile,
    placeholderBudget: '500.000',
  },
  {
    id: 'design-figma-canva',
    title: 'Figma & Canva Design',
    description:
      'Membuat desain UI, landing page, dan aset visual digital sesuai karakter dan kebutuhan brand.',
    icon: FigmaLogo,
    placeholderBudget: '500.000',
  },
]

// Ganti dengan nomor WhatsApp kamu dalam format internasional.
const WHATSAPP_NUMBER = '6281234567890'

export function ServicesList() {
  const [budgets, setBudgets] = useState<Record<string, string>>({})

  const handleBudgetChange = (id: string, value: string) => {
    const rawValue = value.replace(/\D/g, '')

    if (!rawValue) {
      setBudgets((prev) => ({ ...prev, [id]: '' }))
      return
    }

    const formatted = new Intl.NumberFormat('id-ID').format(
      Number(rawValue),
    )

    setBudgets((prev) => ({ ...prev, [id]: formatted }))
  }

  const handleConsultation = (service: ServiceItem) => {
    const userBudget = budgets[service.id]
      ? `Rp ${budgets[service.id]}`
      : 'Belum ditentukan'

    const message = [
      `Halo, saya ingin berkonsultasi mengenai layanan ${service.title}.`,
      '',
      `Estimasi budget: ${userBudget}.`,
      '',
      'Apakah layanan ini bisa disesuaikan dengan kebutuhan proyek saya?',
    ].join('\n')

    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <section
      id="services"
      className="bg-background py-24 transition-colors duration-300 sm:py-28 lg:py-32"
    >
      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-10">

        {/* Section heading */}
        <div className="flex justify-center">
          <SectionHeading
            title="What I Can Do For You"
            description="Solusi digital yang dirancang dengan detail, dibangun dengan presisi, dan disesuaikan dengan kebutuhan proyek Anda."
            centered
          />
        </div>

        {/* Services count */}
        <div className="mt-14 flex items-center justify-between border-b-[0.5px] border-border pb-4">

        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service, index) => {
            const Icon = service.icon

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                  ease: 'easeOut',
                }}
                className={[
                  'group relative flex min-w-0 flex-col justify-between',
                  'border-b-[0.5px] border-border',
                  'p-6 sm:p-7 lg:p-8',
                  // Hover background: Putih bersih di mode terang, surface-hover di mode gelap
                  'transition-all duration-300 hover:bg-white dark:hover:bg-surface-hover',
                  index % 3 !== 2
                    ? 'lg:border-r-[0.5px] lg:border-border'
                    : '',
                  index % 2 === 0
                    ? 'md:border-r-[0.5px] md:border-border lg:border-r-[0.5px]'
                    : 'md:border-r-0 lg:border-r-[0.5px]',
                  index === 2 || index === 5
                    ? 'lg:border-r-0'
                    : '',
                ].join(' ')}
              >
                <div>
                  {/* Card top line */}
                  <div className="flex items-center justify-between">
                    <span className="font-inter text-[10px] font-medium tracking-[0.16em] text-muted">
                      SERVICE / {String(index + 1).padStart(2, '0')}
                    </span>

                    <Icon
                      size={21}
                      weight="regular"
                      className="text-muted transition-colors duration-300 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Service title */}
                  <h3 className="mt-8 font-jakarta text-lg font-semibold leading-snug tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent sm:text-xl">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 min-h-[4.5rem] max-w-sm font-inter text-sm leading-7 text-muted">
                    {service.description}
                  </p>
                </div>

                {/* Budget and consultation */}
                <div className="mt-9">
                  <label
                    htmlFor={`budget-${service.id}`}
                    className="mb-3 block font-inter text-[10px] font-medium uppercase tracking-[0.15em] text-muted"
                  >
                    Estimated Budget
                  </label>

                  <div className="flex items-center border-b-[0.5px] border-border transition-colors duration-300 focus-within:border-accent">
                    <span className="pb-3 pr-3 font-inter text-sm font-medium text-muted">
                      Rp
                    </span>

                    <input
                      id={`budget-${service.id}`}
                      type="text"
                      inputMode="numeric"
                      autoComplete="off"
                      placeholder={service.placeholderBudget}
                      value={budgets[service.id] || ''}
                      onChange={(event) =>
                        handleBudgetChange(
                          service.id,
                          event.target.value,
                        )
                      }
                      className="min-w-0 flex-1 bg-transparent pb-3 font-inter text-sm font-medium text-foreground outline-none placeholder:text-subtle/70"
                    />
                  </div>

                  {/* CTA */}
                  <button
                    type="button"
                    onClick={() => handleConsultation(service)}
                    className="mt-6 flex w-full items-center justify-between gap-3 bg-primary px-4 py-3.5 text-left font-inter text-xs font-semibold text-white transition-colors duration-300 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:bg-primary-active dark:bg-accent dark:text-inverse dark:hover:bg-accent-hover"
                  >
                    <span>Konsultasikan Proyek</span>

                    <ArrowRight
                      size={16}
                      weight="bold"
                      className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}