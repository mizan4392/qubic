import assert from 'node:assert/strict'
import test from 'node:test'
import type { GuideArticle, SiteSettings } from '@/lib/types/api'
import {
  buildContentMetadata,
  buildRobots,
  buildSitemap,
  canonicalUrl,
  getSiteUrl,
  isPublishedAndIndexable,
} from '@/lib/seo'
import {
  buildArticleStructuredData,
  buildBreadcrumbStructuredData,
  buildSiteStructuredData,
  serializeJsonLd,
} from '@/lib/structured-data'

process.env.NEXT_PUBLIC_SITE_URL = 'https://travel.example'
const siteUrl = new URL('https://travel.example')

test('content metadata has unique titles, descriptions, canonicals, and social metadata', () => {
  const records = [
    {
      title: 'Tourist visa information',
      slug: 'tourist-visa',
      description: 'Information about tourist visas.',
    },
    {
      title: 'Family travel planning',
      slug: 'family-travel',
      description: 'Information for planning family travel.',
    },
  ]
  const metadata = records.map((record) =>
    buildContentMetadata(record, `/guides/${record.slug}`, 'article'),
  )

  assert.equal(new Set(metadata.map((entry) => entry.title)).size, records.length)
  assert.equal(new Set(metadata.map((entry) => entry.description)).size, records.length)
  records.forEach((record, index) => {
    assert.equal(
      metadata[index].alternates?.canonical,
      canonicalUrl(`/guides/${record.slug}`, siteUrl),
    )
    assert.equal(metadata[index].openGraph?.url, canonicalUrl(`/guides/${record.slug}`, siteUrl))
    assert.equal(JSON.parse(JSON.stringify(metadata[index].openGraph)).type, 'article')
    assert.equal(
      JSON.parse(JSON.stringify(metadata[index].openGraph)).images[0].url,
      canonicalUrl('/opengraph-image', siteUrl),
    )
  })
})

test('uploaded service images use the API origin and the authored image description', () => {
  const metadata = buildContentMetadata(
    {
      title: 'Visa support',
      slug: 'visa-support',
      imageUrl: '/uploads/service-image.webp',
      imageAlt: 'A traveler reviewing visa documents',
    },
    '/services/visa-support',
  )
  const socialImage = JSON.parse(JSON.stringify(metadata.openGraph)).images[0]

  assert.equal(socialImage.url, 'http://localhost:4000/uploads/service-image.webp')
  assert.equal(socialImage.alt, 'A traveler reviewing visa documents')
})

test('noindex and unpublished records receive noindex directives and are excluded from sitemap', () => {
  const visible = { title: 'Visible service', slug: 'visible', published: true }
  const hidden = { title: 'Hidden service', slug: 'hidden', published: true, noindex: true }
  const draft = { title: 'Draft service', slug: 'draft', published: false }

  assert.equal(isPublishedAndIndexable(visible), true)
  assert.equal(isPublishedAndIndexable(hidden), false)
  assert.equal(isPublishedAndIndexable(draft), false)
  assert.deepEqual(buildContentMetadata(hidden, '/services/hidden').robots, {
    index: false,
    follow: true,
    googleBot: { index: false, follow: true, 'max-image-preview': 'large' },
  })

  const entries = buildSitemap(siteUrl, {
    services: [visible, hidden, draft],
    destinations: [],
    guides: [],
    pages: [
      { title: 'Published custom page', slug: 'published-page', published: true },
      { title: 'Noindex custom page', slug: 'secret-page', published: true, noindex: true },
      { title: 'Draft custom page', slug: 'draft-page', published: false },
    ],
  })
  const urls = entries.map((entry) => entry.url)
  assert.ok(urls.includes(canonicalUrl('/services/visible', siteUrl)))
  assert.ok(urls.includes(canonicalUrl('/published-page', siteUrl)))
  assert.ok(!urls.includes(canonicalUrl('/services/hidden', siteUrl)))
  assert.ok(!urls.includes(canonicalUrl('/services/draft', siteUrl)))
  assert.ok(!urls.includes(canonicalUrl('/secret-page', siteUrl)))
  assert.ok(!urls.includes(canonicalUrl('/draft-page', siteUrl)))
})

test('robots publishes the canonical sitemap URL and denies only the API path', () => {
  assert.deepEqual(buildRobots(siteUrl), {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/'] },
    sitemap: canonicalUrl('/sitemap.xml', siteUrl),
  })
})

test('requires a production site URL and uses no invented organization identity', () => {
  assert.throws(() => getSiteUrl(null, 'production'), /must be configured for production/)
  const data = buildSiteStructuredData(null)
  assert.deepEqual(
    data.map((item) => item['@type']),
    ['WebSite'],
  )
})

test('sitemap URLs match generated metadata canonicals and are deduplicated', () => {
  const service = { title: 'Visa support', slug: 'visa-support', published: true }
  const metadata = buildContentMetadata(service, '/services/visa-support')
  const sitemap = buildSitemap(siteUrl, {
    services: [service],
    destinations: [],
    guides: [],
    pages: [],
  })
  const serviceEntries = sitemap.filter((entry) => entry.url === metadata.alternates?.canonical)

  assert.equal(serviceEntries.length, 1)
  assert.equal(new Set(sitemap.map((entry) => entry.url)).size, sitemap.length)
})

test('JSON-LD uses accurate schema types, canonical URLs, and safe serialization', () => {
  const guide: GuideArticle = {
    id: 'guide-id',
    title: 'Travel preparation',
    slug: 'travel-preparation',
    description: 'Practical information for preparing for travel.',
    content: { introduction: 'Visible article content.' },
    requirements: [],
    steps: [],
    faqs: [],
    published: true,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-02-01T00:00:00.000Z',
  }
  const article = buildArticleStructuredData(guide, '/guides/travel-preparation')
  const breadcrumbs = buildBreadcrumbStructuredData([
    { name: 'Home', path: '/' },
    { name: 'Guides', path: '/guides' },
    { name: guide.title, path: '/guides/travel-preparation' },
  ])
  const organizationData = buildSiteStructuredData({
    siteName: 'Sample Organization',
    tagline: '',
    socials: { website: 'https://social.example/profile' },
    heroTitle: '',
  } as SiteSettings)

  assert.equal(article['@type'], 'Article')
  assert.equal(article.mainEntityOfPage, canonicalUrl('/guides/travel-preparation', siteUrl))
  assert.equal(breadcrumbs['@type'], 'BreadcrumbList')
  assert.equal((breadcrumbs.itemListElement as Array<{ position: number }>).length, 3)
  assert.ok(organizationData.some((entry) => entry['@type'] === 'Organization'))
  assert.ok(organizationData.some((entry) => entry['@type'] === 'WebSite'))
  assert.ok(organizationData.every((entry) => entry['@type'] !== 'LocalBusiness'))

  const encoded = serializeJsonLd({ headline: '</script><script>alert(1)</script>' })
  const parsed = JSON.parse(encoded)
  assert.equal(parsed.headline, '</script><script>alert(1)</script>')
  assert.ok(!encoded.includes('</script>'))
})
