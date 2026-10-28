export interface SiteSettings {
  siteName: string
  tagline: string
}
export interface Service { title: string; slug: string }
export interface Destination { title: string; slug: string }
export interface GuideArticle { title: string; slug: string }
export interface Faq { question: string; answer: string }
export interface Testimonial { name: string; text: string }
export interface PaginatedResponse<T> { items: T[]; total: number }
