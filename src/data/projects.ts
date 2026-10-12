import type { Project } from '@/types/project'

export const projects: Project[] = [
  {
    slug: 'the-ride',
    title: 'The Ride',
    category: 'Web Design',
    year: '2026',
    role: 'UI/UX & Web Development',

    shortDescription:
      'Website modern untuk brand mobility dengan fokus pada visual storytelling dan pengalaman pengguna.',

    description:
      'The Ride merupakan konsep website untuk sebuah brand mobility modern. Website dirancang dengan pendekatan editorial, tipografi kuat, visual besar, dan navigasi sederhana untuk memberikan pengalaman yang premium.',

    image: '/images/projects/the-ride.jpg',

    technologies: [
      'React',
      'TanStack Router',
      'Tailwind CSS',
      'Motion',
      'TypeScript',
    ],

    services: [
      'UI/UX Design',
      'Website Development',
      'Responsive Design',
      'Interaction Design',
    ],

    results: [
      'Interface lebih modern dan premium',
      'Navigasi lebih sederhana',
      'Responsive pada berbagai ukuran layar',
      'Animasi interaksi lebih smooth',
    ],
  },

  {
    slug: 'karsa-coffee',
    title: 'Karsa Coffee',
    category: 'Brand Website',
    year: '2026',
    role: 'Design & Development',

    shortDescription:
      'Website coffee shop dengan karakter visual yang hangat dan minimalis.',

    description:
      'Website Karsa Coffee dibuat untuk membangun identitas digital yang kuat. Fokus desain berada pada storytelling, fotografi produk, menu, lokasi, dan pengalaman reservasi.',

    image: '/images/projects/karsa-coffee.jpg',

    technologies: [
      'React',
      'Tailwind CSS',
      'TypeScript',
      'Motion',
    ],

    services: [
      'Web Design',
      'Frontend Development',
      'Brand Interface',
      'Responsive Design',
    ],

    results: [
      'Identitas brand lebih konsisten',
      'Produk lebih menonjol',
      'Mobile experience lebih baik',
      'Informasi lebih mudah ditemukan',
    ],
  },

  {
    slug: 'sagara-studio',
    title: 'Sagara Studio',
    category: 'Creative Agency',
    year: '2026',
    role: 'UI/UX & Frontend',

    shortDescription:
      'Website creative studio dengan pendekatan editorial dan interactive experience.',

    description:
      'Sagara Studio menggunakan pendekatan visual editorial untuk menampilkan layanan, project, dan profil agency dengan cara yang lebih immersive.',

    image: '/images/projects/sagara-studio.jpg',

    technologies: [
      'React',
      'TanStack Router',
      'Tailwind CSS',
      'Motion',
    ],

    services: [
      'Creative Direction',
      'UI Design',
      'Frontend Development',
      'Animation',
    ],

    results: [
      'Portfolio lebih memorable',
      'Visual hierarchy lebih kuat',
      'Interaksi terasa lebih premium',
      'Struktur informasi lebih terorganisir',
    ],
  },

  {
    slug: 'nusa-property',
    title: 'Nusa Property',
    category: 'Property Website',
    year: '2026',
    role: 'UI/UX & Development',

    shortDescription:
      'Website property dengan fokus pada pencarian properti dan presentasi visual.',

    description:
      'Nusa Property dirancang sebagai website property modern dengan fokus pada pencarian, listing, detail properti, dan lead generation.',

    image: '/images/projects/nusa-property.jpg',

    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Motion',
    ],

    services: [
      'UI/UX Design',
      'Frontend Development',
      'Landing Page',
      'Responsive Design',
    ],

    results: [
      'Listing lebih mudah dipahami',
      'Detail properti lebih terstruktur',
      'Call-to-action lebih jelas',
      'Experience mobile lebih baik',
    ],
  },
]

export async function getProjectBySlug(
  slug: string,
): Promise<Project | undefined> {
  return projects.find((project) => project.slug === slug)
}