import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { getPublicDestination } from '@/lib/api/content'
import { buildContentMetadata } from '@/lib/seo'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { apiAssetUrl } from '@/lib/api/client'

export const revalidate = 60

interface DestinationPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: DestinationPageProps): Promise<Metadata> {
  const { slug } = await params
  const destination = await getPublicDestination(slug)
  if (!destination || destination.published === false) notFound()
  return buildContentMetadata(destination, `/destinations/${encodeURIComponent(destination.slug)}`)
}

export default async function DestinationDetailPage({ params }: DestinationPageProps) {
  const { slug } = await params
  const destination = await getPublicDestination(slug)
  if (!destination || destination.published === false) notFound()

  return (
    <div>
      <section
        className="section bg-gradient-to-b from-brand-50 via-white to-surface-50"
        aria-labelledby="dest-title"
      >
        <div className="container">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Destinations', path: '/destinations' },
              {
                name: destination.title,
                path: `/destinations/${encodeURIComponent(destination.slug)}`,
              },
            ]}
          />
          <div className="max-w-4xl mx-auto">
            <Badge variant="primary" className="mb-4 inline-block">
              Destination
            </Badge>
            <h1
              id="dest-title"
              className="text-4xl lg:text-5xl font-bold text-surface-950 tracking-tight mb-4"
            >
              {destination.title}
            </h1>
            <p className="text-lg lg:text-xl text-surface-600 mb-8">{destination.description}</p>
            <div className="flex flex-wrap items-center gap-4">
              {destination.country && <Badge variant="accent">{destination.country}</Badge>}
              {destination.price && (
                <span className="text-brand-600 font-semibold">{destination.price}</span>
              )}
            </div>
          </div>
        </div>
      </section>

      {destination.imageUrl && (
        <section className="section bg-white">
          <div className="container">
            <div className="aspect-video bg-surface-200 rounded-2xl overflow-hidden">
              <img
                src={apiAssetUrl(destination.imageUrl) ?? destination.imageUrl}
                alt={destination.imageAlt || destination.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
      )}

      <section className="section bg-gradient-to-r from-brand-600 via-brand-700 to-brand-800">
        <div className="container text-center">
          <h2 className="display-md text-white mb-4">Planning a visit to {destination.title}?</h2>
          <p className="body-lg text-brand-100 mb-8 max-w-2xl mx-auto">
            Contact us with questions about this destination.
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary">
              Plan Your Trip
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
