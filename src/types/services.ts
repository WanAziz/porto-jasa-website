import type { Icon } from '@phosphor-icons/react'

export interface Service {
  number: string
  title: string
  description: string
  icon: Icon
  features: string[]
}

export interface Technology {
  name: string
  category: string
  icon: Icon
}

export interface ProcessStep {
  number: string
  title: string
  description: string
}