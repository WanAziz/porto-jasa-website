export interface GalleryItem {
  id: number
  title: string
  category: string
  image: string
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

export type Category = string