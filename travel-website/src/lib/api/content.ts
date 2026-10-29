import { cache } from 'react'
import { ApiError } from './client'
import { PUBLIC_API } from './public'

async function lookup<T>(request: () => Promise<T>): Promise<T | null> {
  try {
    return await request()
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null
    throw error
  }
}

export const getPublicService = cache((slug: string) =>
  lookup(() => PUBLIC_API.serviceBySlug(slug)),
)

export const getPublicDestination = cache((slug: string) =>
  lookup(() => PUBLIC_API.destinationBySlug(slug)),
)

export const getPublicGuide = cache((slug: string) => lookup(() => PUBLIC_API.guideBySlug(slug)))

export const getPublicPage = cache((slug: string) => lookup(() => PUBLIC_API.pageBySlug(slug)))

export const getPublicSiteSettings = cache(async () => {
  try {
    return await PUBLIC_API.siteSettings()
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null
    console.error('Could not load public site settings for metadata.')
    return null
  }
})
