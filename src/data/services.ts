import {
  Wrench,
  Palette,
  Code,
  GraduationCap,
  DeviceMobile,
  FigmaLogo,
  BracketsAngle,
  FileCode,
  Stack,
  Globe,
  Terminal,
  Database,
} from '@phosphor-icons/react'

import type { Technology } from '@/types/services'
import type { Service } from '@/types/services'
import type { ProcessStep } from '@/types/services'

export const services: Service[] = [
  {
    number: '01',
    title: 'Fix Bug & Logika Program',
    description:
      'Memperbaiki bug dan alur logika agar website berjalan lebih stabil sesuai kebutuhan.',
    icon: Wrench,
    features: ['Debugging', 'Perbaikan fitur', 'Pengecekan fungsi'],
  },
  {
    number: '02',
    title: 'Slicing Design',
    description:
      'Mengubah desain Figma menjadi tampilan website yang presisi dan responsif.',
    icon: Palette,
    features: [
      'Implementasi desain',
      'Pixel-conscious layout',
      'Responsive UI',
    ],
  },
  {
    number: '03',
    title: 'Frontend Development',
    description:
      'Membangun antarmuka web modern dengan fokus pada visual, performa, dan UX.',
    icon: Code,
    features: ['React & TypeScript', 'Integrasi UI', 'Responsive layout'],
  },
  {
    number: '04',
    title: 'Proyek Web Pembelajaran',
    description:
      'Pendampingan implementasi proyek web untuk kebutuhan pembelajaran dan latihan.',
    icon: GraduationCap,
    features: ['Struktur halaman', 'Implementasi fitur', 'Penjelasan kode'],
  },
  {
    number: '05',
    title: 'Responsive Optimization',
    description:
      'Mengoptimalkan tampilan agar nyaman digunakan di mobile, tablet, dan desktop.',
    icon: DeviceMobile,
    features: ['Mobile layout', 'Perbaikan overflow', 'Cross-device check'],
  },
  {
    number: '06',
    title: 'Figma & Canva Design',
    description:
      'Membuat desain UI, landing page, dan aset visual sesuai karakter brand.',
    icon: FigmaLogo,
    features: ['UI design', 'Landing page concept', 'Visual assets'],
  },
]

export const technologies: Technology[] = [
  { name: 'HTML', category: 'Markup', icon: BracketsAngle },
  { name: 'CSS', category: 'Styling', icon: FileCode },
  { name: 'JavaScript', category: 'Programming', icon: Code },
  { name: 'React', category: 'Frontend library', icon: Code },
  { name: 'Tailwind CSS', category: 'CSS framework', icon: Palette },
  { name: 'Bootstrap', category: 'CSS framework', icon: Stack },
  { name: 'Next.js', category: 'React framework', icon: Globe },
  { name: 'PHP', category: 'Backend', icon: Terminal },
  { name: 'Laravel', category: 'PHP framework', icon: Code },
  { name: 'SQL', category: 'Database', icon: Database },
]

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Briefing',
    description: 'Memahami kebutuhan, target pengguna, dan tujuan proyek.',
  },
  {
    number: '02',
    title: 'Planning',
    description: 'Menentukan ruang lingkup, fitur, biaya, dan timeline.',
  },
  {
    number: '03',
    title: 'Design & Development',
    description: 'Menyusun desain dan membangun website sesuai kesepakatan.',
  },
  {
    number: '04',
    title: 'Testing & Delivery',
    description:
      'Memeriksa responsivitas, fungsi, dan menyerahkan hasil akhir.',
  },
]