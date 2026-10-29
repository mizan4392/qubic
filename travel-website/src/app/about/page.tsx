import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ContentPageRenderer } from '@/components/content/ContentPageRenderer'
import { getPublicPage } from '@/lib/api/content'
import { buildContentMetadata } from '@/lib/seo'
import { buildContentPageStructuredData } from '@/lib/structured-data'
import { JsonLd } from '@/components/seo/JsonLd'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPublicPage('about-us')
  if (!page || page.published === false) notFound()
  return buildContentMetadata(page, '/about')
}

export default async function AboutPage() {
  const page = await getPublicPage('about-us')
  if (!page || page.published === false) notFound()
  const structuredData = buildContentPageStructuredData(page, '/about')

  return (
    <>
      <JsonLd data={structuredData} />
      <ContentPageRenderer page={page} />
    </>
  )
}
