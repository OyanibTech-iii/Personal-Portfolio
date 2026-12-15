export type Post = {
  id: string
  title: string
  excerpt: string
  cover: string
  tags: string[]
  date: string
  readTime: string
}

export interface DeviceModalItem {
  src: string
  title: string
  desc: string
  images?: string[]
  imageLabels?: string[]
  link?: string
  externalText?: string
  hideDetails?: boolean
}

export interface ContributionProject {
  id: string
  title: string
  organization: string
  role: string
  domain: string
  link: string
  image: string
  imageAlt: string
  description: string
  highlights: string[]
  tags: string[]
}
