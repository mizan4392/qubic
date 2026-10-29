import type { MetadataRoute } from 'next'
import { PUBLIC_API } from '@/lib/api/public'

export const revalidate = 60

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const routes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: `${baseUrl}/services`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/destinations`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/guides`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/faq`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/privacy`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
    { url: `${baseUrl}/cookies`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
  ]

  try {
    const [services, destinations, guides, pages] = await Promise.all([
      PUBLIC_API.services(1, 100),
      PUBLIC_API.destinations(1, 100),
      PUBLIC_API.guides(1, 100),
      PUBLIC_API.pages(1, 100),
    ])

    const hiddenStaticPaths = new Set<string>()
    const staticPagePaths: Record<string, string> = {
      'about-us': '/about',
      about: '/about',
      contact: '/contact',
      'privacy-policy': '/privacy',
      privacy: '/privacy',
      'cookie-policy': '/cookies',
      cookies: '/cookies',
    }
    for (const page of pages.items) {
      const path = staticPagePaths[page.slug]
      if (page.noindex && path) hiddenStaticPaths.add(`${baseUrl}${path}`)
    }
    const retainedRoutes = routes.filter((route) => !hiddenStaticPaths.has(route.url))
    routes.splice(0, routes.length, ...retainedRoutes)

    for (const s of services.items.filter((item) => !item.noindex)) {
      routes.push({ url: `${baseUrl}/services/${s.slug}`, lastModified: new Date(s.updatedAt || new Date()), changeFrequency: 'weekly', priority: 0.7 })
    }
    for (const d of destinations.items.filter((item) => !item.noindex)) {
      routes.push({ url: `${baseUrl}/destinations/${d.slug}`, lastModified: new Date(d.updatedAt || new Date()), changeFrequency: 'weekly', priority: 0.7 })
    }
    for (const g of guides.items.filter((item) => !item.noindex)) {
      routes.push({ url: `${baseUrl}/guides/${g.slug}`, lastModified: new Date(g.updatedAt || new Date()), changeFrequency: 'weekly', priority: 0.7 })
    }
    for (const p of pages.items.filter((item) => !item.noindex)) {
      routes.push({ url: `${baseUrl}/${p.slug}`, lastModified: new Date(p.updatedAt || new Date()), changeFrequency: 'monthly', priority: 0.5 })
    }
  } catch {
    // Silently fail - sitemap will have static routes only
  }

  return routes
}
