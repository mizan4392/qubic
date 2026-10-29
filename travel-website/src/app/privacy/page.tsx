import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ContentPageRenderer } from '@/components/content/ContentPageRenderer'
import { getPublicPage } from '@/lib/api/content'
import { buildContentMetadata } from '@/lib/seo'
import { buildContentPageStructuredData } from '@/lib/structured-data'
import { JsonLd } from '@/components/seo/JsonLd'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPublicPage('privacy-policy')
  if (!page || page.published === false) notFound()
  return buildContentMetadata(page, '/privacy')
}

export default async function PrivacyPage() {
  const page = await getPublicPage('privacy-policy')
  if (!page || page.published === false) notFound()
  const structuredData = buildContentPageStructuredData(page, '/privacy')

  return (
    <>
      <JsonLd data={structuredData} />
      <ContentPageRenderer page={page} />
    </>
  )
}
