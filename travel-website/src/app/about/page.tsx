import { Metadata } from 'next'
import { ErrorState } from '@/components/states/ErrorState'
import { ContentPageRenderer } from '@/components/content/ContentPageRenderer'
import { PUBLIC_API } from '@/lib/api/public'
import type { ContentPage } from '@/lib/types/api'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  try {
    const page = await PUBLIC_API.pageBySlug('about-us')
    return {
      title: page.seoTitle || page.title,
      description: page.seoDescription || page.description || undefined,
      robots: { index: !page.noindex, follow: true },
    }
  } catch {
    return { title: 'About Us' }
  }
}

export default async function AboutPage() {
  let page: ContentPage | null = null
  try {
    page = await PUBLIC_API.pageBySlug('about-us')
  } catch {
    return <ErrorState title="Unable to load about page" />
  }
  if (!page) return <ErrorState title="About page not found" />

  return <ContentPageRenderer page={page} />
}
