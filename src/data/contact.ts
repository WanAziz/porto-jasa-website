
import {
  WhatsappLogo,
  EnvelopeSimple,
  Globe,
  Clock,
} from '@phosphor-icons/react'

import type {
  ContactCard,
  ProjectTypeOption,
} from '@/types/contact'

// Ganti dengan alamat email milikmu.
export const CONTACT_EMAIL = 'hello@yourdomain.com'

// Gunakan kode negara tanpa tanda +, spasi, atau strip.
// Contoh: 6281234567890
export const CONTACT_WHATSAPP = ''

export const contactCards: ContactCard[] = [
  {
    title: 'WhatsApp',
    description: 'Diskusi awal dan konsultasi',
    icon: WhatsappLogo,
    href: CONTACT_WHATSAPP
      ? `https://wa.me/${CONTACT_WHATSAPP}`
      : '#project-form',
    external: Boolean(CONTACT_WHATSAPP),
  },
  {
    title: 'Email',
    description: 'Brief dan detail proyek',
    icon: EnvelopeSimple,
    href: `mailto:${CONTACT_EMAIL}`,
    external: false,
  },
  {
    title: 'Layanan',
    description: 'Design hingga development',
    icon: Globe,
    href: '#project-form',
    external: false,
  },
  {
    title: 'Respons',
    description: 'Target balasan 1 × 24 jam',
    icon: Clock,
    href: '#project-form',
    external: false,
  },
]

export const projectTypes: ProjectTypeOption[] = [
  {
    value: 'Website design',
    label: 'Website design',
  },
  {
    value: 'Landing page',
    label: 'Landing page',
  },
  {
    value: 'Website development',
    label: 'Website development',
  },
  {
    value: 'UI/UX design',
    label: 'UI/UX design',
  },
  {
    value: 'Website redesign',
    label: 'Website redesign',
  },
  {
    value: 'Other',
    label: 'Lainnya',
  },
]
