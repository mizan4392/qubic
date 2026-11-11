export interface AdminPaginationQuery {
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: "ASC" | "DESC"
  search?: string
  published?: boolean
  status?: InquiryStatus
  inquiryType?: InquiryType
}

export type InquiryStatus = "new" | "contacted" | "closed"
export type InquiryType = "contact" | "visa-assistance" | "flight-ticket"

export interface AdminPaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface AdminSeoFields {
  seoTitle?: string | null
  seoDescription?: string | null
  seoImage?: string | null
}

export interface ServiceAdminDto {
  id: string
  title: string
  slug: string
  description?: string | null
  icon?: string | null
  imageUrl?: string | null
  imageAlt?: string | null
  order: number
  published: boolean
  noindex: boolean
  content: Record<string, unknown>
  seoTitle?: string | null
  seoDescription?: string | null
  seoImage?: string | null
  createdAt?: string
  updatedAt?: string
  deletedAt?: string | null
}

export interface DestinationAdminDto {
  id: string
  title: string
  slug: string
  country?: string | null
  description?: string | null
  imageUrl?: string | null
  imageAlt?: string | null
  price?: string | null
  order: number
  published: boolean
  noindex: boolean
  seoTitle?: string | null
  seoDescription?: string | null
  seoImage?: string | null
  createdAt?: string
  updatedAt?: string
  deletedAt?: string | null
}

export interface GuideArticleAdminDto {
  id: string
  title: string
  slug: string
  country?: string | null
  description?: string | null
  content: Record<string, unknown>
  requirements: string[]
  steps: string[]
  faqs: Array<{ question: string; answer: string }>
  order: number
  published: boolean
  noindex: boolean
  seoTitle?: string | null
  seoDescription?: string | null
  seoImage?: string | null
  createdAt?: string
  updatedAt?: string
  deletedAt?: string | null
}

export interface ContentPageAdminDto {
  id: string
  title: string
  slug: string
  description?: string | null
  content: Record<string, unknown>
  order: number
  published: boolean
  noindex: boolean
  seoTitle?: string | null
  seoDescription?: string | null
  seoImage?: string | null
  createdAt?: string
  updatedAt?: string
  deletedAt?: string | null
}

export interface FaqAdminDto {
  id: string
  question: string
  answer: string
  order: number
  published: boolean
  createdAt?: string
  updatedAt?: string
  deletedAt?: string | null
}

export interface TestimonialAdminDto {
  id: string
  name: string
  role?: string | null
  text: string
  imageUrl?: string | null
  rating: number
  order: number
  published: boolean
  createdAt?: string
  updatedAt?: string
  deletedAt?: string | null
}

export interface SiteSettingsAdminDto {
  id: string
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
  createdAt?: string
  updatedAt?: string
}

export interface CurrentAdminDto {
  id: string
  email: string
  name?: string | null
  role: "admin" | "editor"
  isActive: boolean
  lastLoginAt?: string | null
}

export interface InquiryAdminDto {
  id: string
  name: string
  email: string
  phone?: string | null
  service?: string | null
  message: string
  origin?: string | null
  destination?: string | null
  departureDate?: string | null
  returnDate?: string | null
  inquiryType?: InquiryType | string | null
  status: InquiryStatus
  source?: string
  adminNotes?: string | null
  contactedAt?: string | null
  closedAt?: string | null
  createdAt?: string
  updatedAt?: string
}
