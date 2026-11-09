import type { Metadata, MetadataRoute } from 'next'
import { API_CONFIG } from '@/lib/api/client'

export interface SeoContent {
  title: string
  slug: string
  description?: string | null
  seoTitle?: string | null
  seoDescription?: string | null
  seoImage?: string | null
  imageUrl?: string | null
  imageAlt?: string | null
  noindex?: boolean
  published?: boolean
  createdAt?: string | null
  updatedAt?: string | null
  country?: string | null
}

export interface SitemapContent extends SeoContent {}

export interface SitemapRecord {
  url: string
  lastModified?: Date
  changeFrequency?: MetadataRoute.Sitemap[number]['changeFrequency']
  priority?: number
}

export function getSiteUrl(
  configuredUrlOverride?: string | null,
  environment = process.env.NODE_ENV,
): URL {
  const configuredUrl =
    configuredUrlOverride === undefined
      ? process.env.NEXT_PUBLIC_SITE_URL
      : configuredUrlOverride || undefined
  if (!configuredUrl && environment === 'production') {
    throw new Error('NEXT_PUBLIC_SITE_URL must be configured for production.')
  }

  let url: URL

  try {
    url = new URL(configuredUrl || 'http://localhost:3000')
  } catch {
    throw new Error('NEXT_PUBLIC_SITE_URL must be a valid absolute URL.')
  }

  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
    throw new Error('NEXT_PUBLIC_SITE_URL must use HTTP or HTTPS and must not contain credentials.')
  }

  if (url.pathname !== '/' || url.search || url.hash) {
    throw new Error('NEXT_PUBLIC_SITE_URL must contain only the site origin.')
  }

  return url
}

export function canonicalUrl(path: string, siteUrl = getSiteUrl()): string {
  if (!path.startsWith('/') || path.startsWith('//') || path.includes('?') || path.includes('#')) {
    throw new Error(`Canonical paths must be local absolute paths without query/hash: ${path}`)
  }

  return new URL(path, siteUrl).toString()
}

export function isPublishedAndIndexable(
  content: Pick<SeoContent, 'published' | 'noindex'>,
): boolean {
  // Public API collection endpoints are published-only; reject explicit drafts as a safeguard.
  return content.published !== false && content.noindex !== true
}

function stripMarkup(value: string): string {
  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim()
}

function contentDescription(content: SeoContent): string {
  return stripMarkup(
    content.seoDescription || content.description || `${content.title} information.`,
  )
}

function imageUrl(image: string | null | undefined, siteUrl: URL): string | undefined {
  if (!image?.trim()) return undefined

  try {
    const apiOrigin = new URL(API_CONFIG.baseUrl).origin
    const baseUrl = image.startsWith('/uploads/') ? apiOrigin : siteUrl
    const url = new URL(image, baseUrl)
    return ['http:', 'https:'].includes(url.protocol) ? url.toString() : undefined
  } catch {
    return undefined
  }
}

export function buildContentMetadata(
  content: SeoContent,
  path: string,
  type: 'website' | 'article' = 'website',
): Metadata {
  const siteUrl = getSiteUrl()
  const title = content.seoTitle?.trim() || content.title.trim()
  const description = contentDescription(content)
  const canonical = canonicalUrl(path, siteUrl)
  const socialImage =
    imageUrl(content.seoImage || content.imageUrl, siteUrl) ||
    canonicalUrl('/opengraph-image', siteUrl)

  return {
    title,
    description,
    alternates: { canonical },
    robots: {
      index: isPublishedAndIndexable(content),
      follow: true,
      googleBot: {
        index: isPublishedAndIndexable(content),
        follow: true,
        'max-image-preview': 'large',
      },
    },
    openGraph: {
      type,
      url: canonical,
      title,
      description,
      images: [{ url: socialImage, alt: content.imageAlt || content.title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [socialImage] },
  }
}

export function buildStaticMetadata(title: string, description: string, path: string): Metadata {
  return buildContentMetadata({ title, slug: path, description }, path)
}

export function buildRobots(siteUrl = getSiteUrl()): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    },
    sitemap: canonicalUrl('/sitemap.xml', siteUrl),
  }
}

function sitemapDate(content: SitemapContent): Date | undefined {
  const date = content.updatedAt || content.createdAt
  if (!date) return undefined

  const parsed = new Date(date)
  return Number.isNaN(parsed.getTime()) ? undefined : parsed
}

export function buildSitemap(
  siteUrl: URL,
  collections: {
    services: SitemapContent[]
    destinations: SitemapContent[]
    guides: SitemapContent[]
    pages: SitemapContent[]
  },
): MetadataRoute.Sitemap {
  const entries: SitemapRecord[] = [
    { url: canonicalUrl('/', siteUrl), changeFrequency: 'daily', priority: 1 },
    { url: canonicalUrl('/services', siteUrl), changeFrequency: 'weekly', priority: 0.8 },
    { url: canonicalUrl('/destinations', siteUrl), changeFrequency: 'weekly', priority: 0.8 },
    { url: canonicalUrl('/guides', siteUrl), changeFrequency: 'weekly', priority: 0.8 },
    { url: canonicalUrl('/contact', siteUrl), changeFrequency: 'monthly', priority: 0.5 },
    { url: canonicalUrl('/faq', siteUrl), changeFrequency: 'monthly', priority: 0.5 },
  ]

  const staticPagePaths: Record<string, string> = {
    'about-us': '/about',
    'privacy-policy': '/privacy',
    'cookie-policy': '/cookies',
  }
  const staticPageRecords = new Map<string, SitemapContent>()

  for (const page of collections.pages) {
    const path = staticPagePaths[page.slug]
    if (path) staticPageRecords.set(path, page)
  }

  for (const path of ['/about', '/privacy', '/cookies']) {
    const record = staticPageRecords.get(path)
    if (record && isPublishedAndIndexable(record)) {
      entries.push({
        url: canonicalUrl(path, siteUrl),
        lastModified: sitemapDate(record),
        changeFrequency: 'monthly',
        priority: path === '/about' ? 0.5 : 0.3,
      })
    }
  }

  const reservedPageSlugs = new Set([
    'about-us',
    'about',
    'privacy-policy',
    'privacy',
    'cookie-policy',
    'cookies',
    'contact',
    'faq',
    'services',
    'destinations',
    'guides',
  ])
  for (const page of collections.pages) {
    if (!reservedPageSlugs.has(page.slug) && isPublishedAndIndexable(page)) {
      entries.push({
        url: canonicalUrl(`/${encodeURIComponent(page.slug)}`, siteUrl),
        lastModified: sitemapDate(page),
        changeFrequency: 'monthly',
        priority: 0.5,
      })
    }
  }

  for (const [collection, route, priority] of [
    [collections.services, 'services', 0.7],
    [collections.destinations, 'destinations', 0.7],
    [collections.guides, 'guides', 0.7],
  ] as const) {
    for (const content of collection) {
      if (!isPublishedAndIndexable(content)) continue
      entries.push({
        url: canonicalUrl(`/${route}/${encodeURIComponent(content.slug)}`, siteUrl),
        lastModified: sitemapDate(content),
        changeFrequency: 'weekly',
        priority,
      })
    }
  }

  const uniqueEntries = new Map<string, SitemapRecord>()
  for (const entry of entries) uniqueEntries.set(entry.url, entry)
  return [...uniqueEntries.values()]
}
