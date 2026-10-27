import { apiGet, apiPost } from './client'
import type {
  SiteSettings,
  Service,
  Destination,
  GuideArticle,
  ContentPage,
  Faq,
  Testimonial,
  PaginatedResponse,
} from '@/lib/types/api'

export const PUBLIC_API = {
  siteSettings: () => apiGet<SiteSettings>('/public/site-settings', { tags: ['site-settings'] }),
  services: (page = 1, limit = 100) =>
    apiGet<PaginatedResponse<Service>>(`/public/services?page=${page}&limit=${limit}`, { tags: ['services'] }),
  serviceBySlug: (slug: string) =>
    apiGet<Service>(`/public/services/${encodeURIComponent(slug)}`, { tags: ['services', `service-${slug}`] }),
  destinations: (page = 1, limit = 100, country?: string) =>
    apiGet<PaginatedResponse<Destination>>(
      `/public/destinations?page=${page}&limit=${limit}${country ? `&country=${encodeURIComponent(country)}` : ''}`,
      { tags: ['destinations'] },
    ),
  destinationBySlug: (slug: string) =>
    apiGet<Destination>(`/public/destinations/${encodeURIComponent(slug)}`, { tags: ['destinations', `destination-${slug}`] }),
  guides: (page = 1, limit = 100, country?: string) =>
    apiGet<PaginatedResponse<GuideArticle>>(
      `/public/guides?page=${page}&limit=${limit}${country ? `&country=${encodeURIComponent(country)}` : ''}`,
      { tags: ['guides'] },
    ),
  guideBySlug: (slug: string) =>
    apiGet<GuideArticle>(`/public/guides/${encodeURIComponent(slug)}`, { tags: ['guides', `guide-${slug}`] }),
  pages: (page = 1, limit = 100) =>
    apiGet<PaginatedResponse<ContentPage>>(`/public/pages?page=${page}&limit=${limit}`, { tags: ['pages'] }),
  pageBySlug: (slug: string) =>
    apiGet<ContentPage>(`/public/pages/${encodeURIComponent(slug)}`, { tags: ['pages', `page-${slug}`] }),
  faqs: (page = 1, limit = 100) =>
    apiGet<PaginatedResponse<Faq>>(`/public/faqs?page=${page}&limit=${limit}`, { tags: ['faqs'] }),
  testimonials: (page = 1, limit = 100) =>
    apiGet<PaginatedResponse<Testimonial>>(`/public/testimonials?page=${page}&limit=${limit}`, { tags: ['testimonials'] }),
  submitInquiry: (data: Record<string, unknown>) =>
    apiPost<{ id: string }>('/public/inquiries', data),
}
