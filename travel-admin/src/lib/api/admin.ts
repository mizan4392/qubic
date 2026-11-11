import { api } from "./client"
import type {
  AdminSeoFields,
  AdminPaginationQuery,
  AdminPaginatedResponse,
  ServiceAdminDto,
  DestinationAdminDto,
  GuideArticleAdminDto,
  ContentPageAdminDto,
  FaqAdminDto,
  TestimonialAdminDto,
  SiteSettingsAdminDto,
  CurrentAdminDto,
  InquiryAdminDto,
  InquiryStatus,
} from "@/lib/types/api"

export type { CurrentAdminDto, InquiryAdminDto }

export const ADMIN_API = {
  me: () => api.get<CurrentAdminDto>("/auth/me"),
  login: (data: { email: string; password: string }) =>
    api.post<CurrentAdminDto>("/auth/login", data),
  logout: () => api.post<{ message: string }>("/auth/logout"),
  uploadServiceImage: (file: File) => {
    const formData = new FormData()
    formData.append("file", file)
    return api.upload<{ imageUrl: string }>(
      "/admin/uploads/service-image",
      formData,
    )
  },

  uploadDestinationImage: (file: File) => {
    const formData = new FormData()
    formData.append("file", file)
    return api.upload<{ imageUrl: string }>(
      "/admin/uploads/destination-image",
      formData,
    )
  },

  siteSettings: () => api.get<SiteSettingsAdminDto | null>("/admin/site-settings"),
  updateSiteSettings: (data: Partial<SiteSettingsAdminDto> & { seo?: AdminSeoFields }) =>
    api.patch<SiteSettingsAdminDto>("/admin/site-settings", data),

  services: (q: AdminPaginationQuery) =>
    api.get<AdminPaginatedResponse<ServiceAdminDto>>("/admin/services", q),
  getService: (id: string) => api.get<ServiceAdminDto>(`/admin/services/${id}`),
  createService: (data: unknown) =>
    api.post<ServiceAdminDto>("/admin/services", data),
  updateService: (id: string, data: unknown) =>
    api.patch<ServiceAdminDto>(`/admin/services/${id}`, data),
  deleteService: (id: string) => api.delete<void>(`/admin/services/${id}`),

  destinations: (q: AdminPaginationQuery) =>
    api.get<AdminPaginatedResponse<DestinationAdminDto>>("/admin/destinations", q),
  getDestination: (id: string) => api.get<DestinationAdminDto>(`/admin/destinations/${id}`),
  createDestination: (data: unknown) =>
    api.post<DestinationAdminDto>("/admin/destinations", data),
  updateDestination: (id: string, data: unknown) =>
    api.patch<DestinationAdminDto>(`/admin/destinations/${id}`, data),
  deleteDestination: (id: string) => api.delete<void>(`/admin/destinations/${id}`),

  guides: (q: AdminPaginationQuery) =>
    api.get<AdminPaginatedResponse<GuideArticleAdminDto>>("/admin/guides", q),
  getGuide: (id: string) => api.get<GuideArticleAdminDto>(`/admin/guides/${id}`),
  createGuide: (data: unknown) =>
    api.post<GuideArticleAdminDto>("/admin/guides", data),
  updateGuide: (id: string, data: unknown) =>
    api.patch<GuideArticleAdminDto>(`/admin/guides/${id}`, data),
  deleteGuide: (id: string) => api.delete<void>(`/admin/guides/${id}`),

  pages: (q: AdminPaginationQuery) =>
    api.get<AdminPaginatedResponse<ContentPageAdminDto>>("/admin/pages", q),
  getPage: (id: string) => api.get<ContentPageAdminDto>(`/admin/pages/${id}`),
  createPage: (data: unknown) =>
    api.post<ContentPageAdminDto>("/admin/pages", data),
  updatePage: (id: string, data: unknown) =>
    api.patch<ContentPageAdminDto>(`/admin/pages/${id}`, data),
  deletePage: (id: string) => api.delete<void>(`/admin/pages/${id}`),

  faqs: (q: AdminPaginationQuery) =>
    api.get<AdminPaginatedResponse<FaqAdminDto>>("/admin/faqs", q),
  getFaq: (id: string) => api.get<FaqAdminDto>(`/admin/faqs/${id}`),
  createFaq: (data: unknown) => api.post<FaqAdminDto>("/admin/faqs", data),
  updateFaq: (id: string, data: unknown) =>
    api.patch<FaqAdminDto>(`/admin/faqs/${id}`, data),
  deleteFaq: (id: string) => api.delete<void>(`/admin/faqs/${id}`),

  testimonials: (q: AdminPaginationQuery) =>
    api.get<AdminPaginatedResponse<TestimonialAdminDto>>("/admin/testimonials", q),
  getTestimonial: (id: string) => api.get<TestimonialAdminDto>(`/admin/testimonials/${id}`),
  createTestimonial: (data: unknown) =>
    api.post<TestimonialAdminDto>("/admin/testimonials", data),
  updateTestimonial: (id: string, data: unknown) =>
    api.patch<TestimonialAdminDto>(`/admin/testimonials/${id}`, data),
  deleteTestimonial: (id: string) => api.delete<void>(`/admin/testimonials/${id}`),

  inquiries: (q: AdminPaginationQuery) =>
    api.get<AdminPaginatedResponse<InquiryAdminDto>>("/admin/inquiries", q),
  getInquiry: (id: string) => api.get<InquiryAdminDto>(`/admin/inquiries/${id}`),
  updateInquiry: (id: string, data: { status?: InquiryStatus; adminNotes?: string | null }) =>
    api.patch<InquiryAdminDto>(`/admin/inquiries/${id}`, data),
}
