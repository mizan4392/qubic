import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ContentPageRenderer } from '@/components/content/ContentPageRenderer'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { JsonLd } from '@/components/seo/JsonLd'
import { getPublicPage } from '@/lib/api/content'
import { buildContentMetadata } from '@/lib/seo'
import { buildContentPageStructuredData } from '@/lib/structured-data'

export const revalidate = 60

interface PageProps {
  params: Promise<{ slug: string }>
}

const reservedSlugs = new Set([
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

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  if (reservedSlugs.has(slug)) notFound()

  const page = await getPublicPage(slug)
  if (!page || page.published === false) notFound()
  return buildContentMetadata(page, `/${encodeURIComponent(page.slug)}`)
}

export default async function PublishedContentPage({ params }: PageProps) {
  const { slug } = await params
  if (reservedSlugs.has(slug)) notFound()

  const page = await getPublicPage(slug)
  if (!page || page.published === false) notFound()
  const canonicalPath = `/${encodeURIComponent(page.slug)}`
  const structuredData = buildContentPageStructuredData(page, canonicalPath)

  return (
    <>
      <div className="container pt-8">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: page.title, path: canonicalPath },
          ]}
        />
      </div>
      {structuredData && <JsonLd data={structuredData} />}
      <ContentPageRenderer page={page} />
    </>
  )
}
