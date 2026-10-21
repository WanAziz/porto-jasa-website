
import type { ComponentType } from 'react'
import type { IconProps } from '@phosphor-icons/react'

export type ContactCard = {
  title: string
  description: string
  icon: ComponentType<IconProps>
  href: string
  external: boolean
}

export type ProjectType =
  | 'Website design'
  | 'Landing page'
  | 'Website development'
  | 'UI/UX design'
  | 'Website redesign'
  | 'Other'

export type ProjectTypeOption = {
  value: ProjectType
  label: string
}

export type ProjectInquiryValues = {
  name: string
  email: string
  type: ProjectType
  details: string
}
