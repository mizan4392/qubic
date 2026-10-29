import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/states/EmptyState'
import { ErrorState } from '@/components/states/ErrorState'
import { PUBLIC_API } from '@/lib/api/public'
import type { Destination } from '@/lib/types/api'
import { buildStaticMetadata } from '@/lib/seo'

export const revalidate = 60
export const metadata: Metadata = buildStaticMetadata(
  'Travel destinations',
  'Browse the destinations available on this website.',
  '/destinations',
)

export default async function DestinationsPage() {
  let destinations: Destination[] = []
  let error = false
  try {
    const res = await PUBLIC_API.destinations(1, 100)
    destinations = res.items.filter((destination) => destination.published !== false)
  } catch {
    error = true
  }

  if (error) return <ErrorState title="Unable to load destinations" />

  return (
    <div className="section">
      <div className="container">
        <div className="section-header">
          <Badge variant="primary" className="mb-4">
            Destinations
          </Badge>
          <h1 className="section-title">Explore the World</h1>
          <p className="section-subtitle">
            Browse destination information published on this website.
          </p>
        </div>

        {destinations.length === 0 ? (
          <EmptyState
            title="No destinations available"
            description="Destinations will appear here once published."
          />
        ) : (
          <div className="grid-auto-fit-md">
            {destinations.map((dest) => (
              <Card key={dest.id} variant="hover" className="overflow-hidden">
                <div className="aspect-video bg-surface-200 relative">
                  {dest.imageUrl && (
                    <img
                      src={dest.imageUrl}
                      alt={dest.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="heading-md">{dest.title}</h3>
                    {dest.country && <Badge variant="neutral">{dest.country}</Badge>}
                  </div>
                  <p className="body-sm text-surface-600 mb-4">{dest.description}</p>
                  {dest.price && <p className="text-brand-600 font-semibold mb-2">{dest.price}</p>}
                  <Link
                    href={`/destinations/${dest.slug}`}
                    className="text-brand-600 hover:text-brand-700 font-medium text-sm inline-flex items-center gap-1"
                  >
                    View details <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
