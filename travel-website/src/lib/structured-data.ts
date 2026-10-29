import type { ContentPage, GuideArticle, SiteSettings } from '@/lib/types/api'
import { canonicalUrl } from '@/lib/seo'

export interface BreadcrumbItem {
  name: string
  path: string
}

export function buildSiteStructuredData(settings: SiteSettings | null): Record<string, unknown>[] {
  const name = settings?.siteName?.trim()
  const website: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${canonicalUrl('/')}#website`,
    url: canonicalUrl('/'),
    ...(name ? { name } : {}),
  }
  if (!settings || !name) return [website]

  const organizationId = `${canonicalUrl('/')}#organization`
  const organization: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': organizationId,
    name,
    url: canonicalUrl('/'),
  }
  website.publisher = { '@id': organizationId }

  return [organization, website]
}

export function buildBreadcrumbStructuredData(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  }
}

export function buildArticleStructuredData(
  guide: GuideArticle,
  path: string,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    mainEntityOfPage: canonicalUrl(path),
    ...(guide.description ? { description: guide.description } : {}),
  }
}

export function buildContentPageStructuredData(
  page: ContentPage,
  path = `/${encodeURIComponent(page.slug)}`,
): Record<string, unknown> | null {
  if (!page.title.trim() || !page.slug.trim()) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.title,
    url: canonicalUrl(path),
    ...(page.description ? { description: page.description } : {}),
  }
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
}
