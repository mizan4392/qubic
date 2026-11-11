import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Globe } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { EmptyState } from '@/components/states/EmptyState'
import { PUBLIC_API } from '@/lib/api/public'
import type { Destination } from '@/lib/types/api'
import { buildStaticMetadata } from '@/lib/seo'
import { apiAssetUrl } from '@/lib/api/client'

export const revalidate = 60
export const metadata: Metadata = buildStaticMetadata(
  'Travel destinations',
  'Browse the destinations available on this website.',
  '/destinations',
)

export default async function DestinationsPage() {
  const destinations = await PUBLIC_API.destinations(1, 100).then((res) =>
    res.items.filter((destination) => destination.published !== false)
  )

  return (
    <section className="section bg-surface-50">
      <div className="container">
        <div className="section-header">
          <Badge variant="accent" className="mb-4">
            Destinations
          </Badge>
          <h1 className="section-title">Explore the World</h1>
          <p className="section-subtitle">
            Curated destinations with expert local knowledge.
          </p>
        </div>

        {destinations.length === 0 ? (
          <EmptyState
            title="No destinations available"
            description="Destinations will appear here once published."
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((dest) => (
              <Link
                key={dest.id}
                href={`/destinations/${dest.slug}`}
                className="group block rounded-2xl border border-surface-200 bg-white shadow-sm overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-brand-300 hover:-translate-y-1"
              >
                <div className="aspect-[4/3] overflow-hidden bg-surface-200">
                  {dest.imageUrl ? (
                    <img
                      src={apiAssetUrl(dest.imageUrl) ?? dest.imageUrl}
                      alt={dest.imageAlt || dest.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-50 to-accent-50">
                      <Globe className="h-12 w-12 text-brand-300" />
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="heading-md group-hover:text-brand-600 transition-colors">
                      {dest.title}
                    </h3>
                    {dest.country && <Badge variant="neutral">{dest.country}</Badge>}
                  </div>
                  <p className="body-sm text-surface-600 mb-4 line-clamp-2">{dest.description}</p>
                  {dest.price && (
                    <p className="text-brand-600 font-semibold mb-2">{dest.price}</p>
                  )}
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 group-hover:gap-2 transition-all">
                    View details <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}