import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/states/EmptyState'
import { ErrorState } from '@/components/states/ErrorState'
import { PUBLIC_API } from '@/lib/api/public'
import type { Service } from '@/lib/types/api'
import { buildStaticMetadata } from '@/lib/seo'

export const revalidate = 60
export const metadata: Metadata = buildStaticMetadata(
  'Travel services',
  'Browse the travel services available on this website.',
  '/services',
)

export default async function ServicesPage() {
  let services: Service[] = []
  let error = false
  try {
    const res = await PUBLIC_API.services(1, 100)
    services = res.items.filter((service) => service.published !== false)
  } catch {
    error = true
  }

  if (error) {
    return <ErrorState title="Unable to load services" />
  }

  return (
    <div className="section">
      <div className="container">
        <div className="section-header">
          <Badge variant="primary" className="mb-4">
            Our Services
          </Badge>
          <h1 className="section-title">What We Offer</h1>
          <p className="section-subtitle">
            Professional travel and visa services tailored to your needs.
          </p>
        </div>

        {services.length === 0 ? (
          <EmptyState
            title="No services available"
            description="Services will appear here once published by the admin."
          />
        ) : (
          <div className="grid-auto-fit-md">
            {services.map((service) => (
              <Card key={service.id} variant="hover" className="p-6">
                <div className="text-3xl mb-4">{service.icon || '✈️'}</div>
                <h3 className="heading-md mb-2">{service.title}</h3>
                <p className="body-sm text-surface-600 mb-4">{service.description}</p>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-brand-600 hover:text-brand-700 font-medium text-sm inline-flex items-center gap-1"
                >
                  Learn more <ArrowRight className="w-4 h-4" />
                </Link>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
