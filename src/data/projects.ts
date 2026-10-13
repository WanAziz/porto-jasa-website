
import type { Project } from '@/types/project'

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=85`

export const projects: Project[] = [
  {
    slug: 'the-ride',
    title: 'The Ride',
    category: 'Web Design',
    year: '2026',
    role: 'UI/UX & Web Development',
    shortDescription:
      'Website otomotif dengan visual storytelling dan pengalaman digital yang dinamis.',
    description:
      'The Ride adalah konsep website untuk brand mobility modern. Desain editorial, fotografi otomotif, tipografi kuat, dan interaksi halus membentuk pengalaman digital premium.',
    image: unsplash('photo-1492144534655-ae79c964c9d7'),
    technologies: ['React', 'TanStack Router', 'Tailwind CSS', 'Motion', 'TypeScript'],
    services: ['UI/UX Design', 'Website Development', 'Responsive Design', 'Interaction Design'],
    results: [
      'Visual brand lebih premium',
      'Navigasi lebih sederhana',
      'Tampilan responsif',
      'Interaksi lebih intuitif',
    ],
  },
  {
    slug: 'karsa-coffee',
    title: 'Karsa Coffee',
    category: 'Brand Website',
    year: '2026',
    role: 'Design & Development',
    shortDescription:
      'Website coffee shop minimalis dengan suasana hangat dan karakter brand yang kuat.',
    description:
      'Karsa Coffee mengutamakan fotografi produk, cerita brand, informasi menu, dan lokasi dalam satu pengalaman digital yang hangat dan mudah digunakan.',
    image: unsplash('photo-1442512595331-e89e73853f31'),
    technologies: ['React', 'Tailwind CSS', 'TypeScript', 'Motion'],
    services: ['Web Design', 'Frontend Development', 'Brand Interface', 'Responsive Design'],
    results: [
      'Identitas brand lebih konsisten',
      'Produk lebih menonjol',
      'Pengalaman mobile lebih baik',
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
      'Portfolio creative studio dengan tata letak editorial dan visual eksperimental.',
    description:
      'Sagara Studio menampilkan karya, layanan kreatif, dan profil studio melalui komposisi visual editorial, tata letak asimetris, dan navigasi minimalis.',
    image: unsplash('photo-1558655146-9f40138edfeb'),
    technologies: ['React', 'TanStack Router', 'Tailwind CSS', 'Motion'],
    services: ['Creative Direction', 'UI Design', 'Frontend Development', 'Animation'],
    results: [
      'Portfolio lebih berkarakter',
      'Hierarki visual lebih kuat',
      'Interaksi lebih menarik',
      'Informasi lebih terorganisir',
    ],
  },
  {
    slug: 'nusa-property',
    title: 'Nusa Property',
    category: 'Property Website',
    year: '2026',
    role: 'UI/UX & Development',
    shortDescription:
      'Website properti modern untuk menampilkan listing dan pengalaman pencarian yang jelas.',
    description:
      'Nusa Property dirancang untuk mempresentasikan properti dengan foto berkualitas, detail yang terstruktur, dan alur kontak yang mudah dijangkau.',
    image: unsplash('photo-1600607687939-ce8a6c25118c'),
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    services: ['UI/UX Design', 'Frontend Development', 'Landing Page', 'Responsive Design'],
    results: [
      'Listing lebih mudah dipahami',
      'Detail properti terorganisir',
      'Call-to-action lebih jelas',
      'Pengalaman mobile lebih baik',
    ],
  },
  {
    slug: 'aster-atelier',
    title: 'Aster Atelier',
    category: 'Fashion & Lifestyle',
    year: '2026',
    role: 'Brand Design & Development',
    shortDescription:
      'Website fashion editorial dengan fotografi berani dan presentasi koleksi yang elegan.',
    description:
      'Aster Atelier merupakan konsep website fashion yang menggabungkan fotografi editorial, tipografi kontemporer, katalog koleksi, dan identitas brand minimalis.',
    image: unsplash('photo-1529139574466-a303027c1d8b'),
    technologies: ['React', 'Tailwind CSS', 'TypeScript', 'Motion'],
    services: ['Art Direction', 'UI Design', 'Web Development', 'Responsive Design'],
    results: [
      'Koleksi tampil lebih menonjol',
      'Identitas visual lebih kuat',
      'Katalog lebih terstruktur',
      'Pengalaman berbelanja lebih nyaman',
    ],
  },
  {
    slug: 'ember-table',
    title: 'Ember Table',
    category: 'Restaurant & Dining',
    year: '2026',
    role: 'UI/UX & Web Development',
    shortDescription:
      'Website restoran dengan fotografi makanan, menu digital, dan pengalaman reservasi.',
    description:
      'Ember Table adalah konsep website restoran yang berfokus pada fotografi makanan, cerita kuliner, presentasi menu, dan kemudahan pengunjung menemukan informasi restoran.',
    image: unsplash('photo-1555939594-58d7cb561ad1'),
    technologies: ['React', 'Tailwind CSS', 'TypeScript'],
    services: ['Website Design', 'Menu Interface', 'Frontend Development', 'Responsive Design'],
    results: [
      'Menu lebih mudah dijelajahi',
      'Visual makanan lebih menonjol',
      'Informasi restoran lebih jelas',
      'Akses mobile lebih nyaman',
    ],
  },
  {
    slug: 'roam-atlas',
    title: 'Roam Atlas',
    category: 'Travel & Tourism',
    year: '2026',
    role: 'Product Design & Development',
    shortDescription:
      'Platform inspirasi perjalanan dengan visual destinasi dan panduan eksplorasi.',
    description:
      'Roam Atlas merupakan konsep platform travel untuk menjelajahi destinasi, melihat inspirasi perjalanan, dan menemukan rekomendasi tempat melalui layout berbasis fotografi.',
    image: unsplash('photo-1500530855697-b586d89ba3ee'),
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    services: ['Product Design', 'UX Research', 'Frontend Development', 'Responsive Design'],
    results: [
      'Destinasi lebih menarik secara visual',
      'Eksplorasi konten lebih sederhana',
      'Informasi perjalanan terstruktur',
      'Navigasi lebih intuitif',
    ],
  },
  {
    slug: 'forma-athletics',
    title: 'Forma Athletics',
    category: 'Fitness & Wellness',
    year: '2026',
    role: 'UI/UX & Frontend',
    shortDescription:
      'Website fitness modern untuk menampilkan program latihan, fasilitas, dan keanggotaan.',
    description:
      'Forma Athletics mengusung visual yang tegas dengan susunan program latihan, informasi fasilitas, pilihan membership, serta ajakan untuk memulai rutinitas kebugaran.',
    image: unsplash('photo-1534438327276-14e5300c3a48'),
    technologies: ['React', 'Tailwind CSS', 'TypeScript', 'Motion'],
    services: ['UI/UX Design', 'Website Development', 'Membership Interface', 'Responsive Design'],
    results: [
      'Program latihan lebih mudah ditemukan',
      'Informasi membership lebih jelas',
      'Tampilan lebih konsisten',
      'Alur pendaftaran lebih terarah',
    ],
  },
  {
    slug: 'mono-devices',
    title: 'Mono Devices',
    category: 'Technology & Products',
    year: '2026',
    role: 'Product Design & Development',
    shortDescription:
      'Website produk teknologi dengan tata letak bersih dan fokus pada fitur utama.',
    description:
      'Mono Devices merupakan konsep website untuk brand perangkat teknologi dengan presentasi produk yang minimalis, penjelasan fitur, spesifikasi, dan struktur informasi yang ringkas.',
    image: unsplash('photo-1516321318423-f06f85e504b3'),
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    services: ['Product UI/UX', 'Website Design', 'Frontend Development', 'Interaction Design'],
    results: [
      'Fitur produk lebih mudah dipahami',
      'Informasi lebih ringkas',
      'Visual lebih konsisten',
      'Pengalaman lintas perangkat lebih baik',
    ],
  },
  {
    slug: 'luma-skin',
    title: 'Luma Skin',
    category: 'Beauty & Skincare',
    year: '2026',
    role: 'Brand Website & UI/UX',
    shortDescription:
      'Website skincare minimalis dengan warna lembut dan presentasi produk yang bersih.',
    description:
      'Luma Skin merupakan konsep digital untuk brand perawatan kulit yang mengutamakan fotografi produk, informasi koleksi, estetika minimalis, dan pengalaman belanja yang mudah dipahami.',
    image: unsplash('photo-1608248543803-ba4f8c70ae0b'),
    technologies: ['React', 'Tailwind CSS', 'TypeScript', 'Motion'],
    services: ['Brand Interface', 'UI/UX Design', 'Frontend Development', 'Responsive Design'],
    results: [
      'Produk lebih menonjol',
      'Identitas visual lebih konsisten',
      'Kategori produk lebih jelas',
      'Pengalaman mobile lebih nyaman',
    ],
  },
]

export async function getProjectBySlug(
  slug: string,
): Promise<Project | undefined> {
  return projects.find((project) => project.slug === slug)
}