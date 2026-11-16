export const categories = [
  'Semua',
  'Website',
  'UI/UX',
  'Branding',
  'Poster',
  'Ilustrasi',
] as const

export type Category = (typeof categories)[number]
export type GalleryCategory = Exclude<Category, 'Semua'>

export interface GalleryItem {
  id: number
  title: string
  subtitle: string
  category: GalleryCategory
  image: string
  ratio: string
}

export interface Feature {
  id: number
  number: string
  label: string
  eyebrow: string
  title: string
  description: string
  points: string[]
}