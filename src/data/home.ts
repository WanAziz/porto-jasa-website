
import type { ServiceItem } from '#/types/home'
import {
  Wrench,
  Palette,
  Code,
  GraduationCap,
  DeviceMobile,
  FigmaLogo,
} from '@phosphor-icons/react'

export const servicesData: ServiceItem[] = [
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