import { Metadata } from 'next'
import { ErrorState } from '@/components/states/ErrorState'
import { ContentPageRenderer } from '@/components/content/ContentPageRenderer'
import { PUBLIC_API } from '@/lib/api/public'
import type { ContentPage } from '@/lib/types/api'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  try {
    const page = await PUBLIC_API.pageBySlug('privacy-policy')
    return {
      title: page.seoTitle || page.title,
      description: page.seoDescription || page.description || undefined,
      robots: { index: !page.noindex, follow: true },
    }
  } catch {
    return { title: 'Privacy Policy' }
  }
}

export default async function PrivacyPage() {
  let page: ContentPage | null = null
  try {
    page = await PUBLIC_API.pageBySlug('privacy-policy')
  } catch {
    return <ErrorState title="Unable to load privacy policy" />
  }
  if (!page) return <ErrorState title="Privacy policy not found" />

  return <ContentPageRenderer page={page} />
}
