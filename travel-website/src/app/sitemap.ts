import type { MetadataRoute } from 'next'
import { PUBLIC_API } from '@/lib/api/public'
import type { PaginatedResponse } from '@/lib/types/api'
import { buildSitemap, getSiteUrl } from '@/lib/seo'

export const dynamic = 'force-dynamic'

async function getAllPages<T>(
  fetchPage: (page: number, limit: number) => Promise<PaginatedResponse<T>>,
): Promise<T[]> {
  try {
    const firstPage = await fetchPage(1, 100)
    if (firstPage.totalPages <= 1) return firstPage.items

    const remainingPages = await Promise.all(
      Array.from({ length: firstPage.totalPages - 1 }, (_, index) => fetchPage(index + 2, 100)),
    )

    return [firstPage, ...remainingPages].flatMap((response) => response.items)
  } catch {
    return []
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, destinations, guides, pages] = await Promise.all([
    getAllPages((page, limit) => PUBLIC_API.services(page, limit)),
    getAllPages((page, limit) => PUBLIC_API.destinations(page, limit)),
    getAllPages((page, limit) => PUBLIC_API.guides(page, limit)),
    getAllPages((page, limit) => PUBLIC_API.pages(page, limit)),
  ])

  return buildSitemap(getSiteUrl(), { services, destinations, guides, pages })
}
