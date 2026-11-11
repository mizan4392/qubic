export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface SiteSettings {
  siteName: string
  tagline: string
  logoUrl?: string | null
  phone?: string | null
  whatsapp?: string | null
  email?: string | null
  address?: string | null
  hours?: string | null
  mapEmbed?: string | null
  socials: Record<string, string | null>
  heroTitle: string
  heroSubtitle?: string | null
  seoTitle?: string | null
  seoDescription?: string | null
  faviconUrl?: string | null
}

export interface Service {
  id: string
  title: string
  slug: string
  description?: string | null
  icon?: string | null
  imageUrl?: string | null
  imageAlt?: string | null
  order?: number
  noindex?: boolean
  published?: boolean
  content: Record<string, unknown>
  seoTitle?: string | null
  seoDescription?: string | null
  seoImage?: string | null
  createdAt?: string | null
  updatedAt?: string | null
}

export interface Destination {
  id: string
  title: string
  slug: string
  country?: string | null
  description?: string | null
  imageUrl?: string | null
  imageAlt?: string | null
  price?: string | null
  order?: number
  noindex?: boolean
  published?: boolean
  seoTitle?: string | null
  seoDescription?: string | null
  seoImage?: string | null
  createdAt?: string | null
  updatedAt?: string | null
}

export interface GuideArticle {
  id: string
  title: string
  slug: string
  country?: string | null
  description?: string | null
  content: Record<string, unknown>
  requirements: string[]
  steps: string[]
  faqs: Array<{ question: string; answer: string }>
  order?: number
  noindex?: boolean
  published?: boolean
  seoTitle?: string | null
  seoDescription?: string | null
  seoImage?: string | null
  createdAt?: string | null
  updatedAt?: string | null
}

export interface ContentPage {
  id: string
  title: string
  slug: string
  description?: string | null
  content: Record<string, unknown>
  order?: number
  noindex?: boolean
  published?: boolean
  seoTitle?: string | null
  seoDescription?: string | null
  seoImage?: string | null
  createdAt?: string | null
  updatedAt?: string | null
}

export interface Faq {
  id: string
  question: string
  answer: string
  order?: number
  createdAt?: string | null
  updatedAt?: string | null
}

export interface Testimonial {
  id: string
  name: string
  role?: string | null
  text: string
  imageUrl?: string | null
  rating: number
  order?: number
  createdAt?: string | null
  updatedAt?: string | null
}
