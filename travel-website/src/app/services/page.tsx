import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { EmptyState } from '@/components/states/EmptyState'
import { PUBLIC_API } from '@/lib/api/public'
import type { Service } from '@/lib/types/api'
import { buildStaticMetadata } from '@/lib/seo'
import { apiAssetUrl } from '@/lib/api/client'

export const revalidate = 60
export const metadata: Metadata = buildStaticMetadata(
  'Travel services',
  'Browse the travel services available on this website.',
  '/services',
)

export default async function ServicesPage() {
  const services = await PUBLIC_API.services(1, 100).then((res) =>
    res.items.filter((service) => service.published !== false)
  )

  return (
    <section className="section bg-white">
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
            description="Services will appear here once published."
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group block rounded-2xl border border-surface-200 bg-white shadow-sm overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-brand-300 hover:-translate-y-1"
              >
                {service.imageUrl ? (
                  <div className="aspect-[16/10] overflow-hidden bg-surface-100">
                    <img
                      src={apiAssetUrl(service.imageUrl) ?? service.imageUrl}
                      alt={service.imageAlt || service.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div
                    className="flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-brand-50 to-accent-50 rounded-t-2xl"
                  >
                    <span className="text-5xl">
                      {service.icon || '✈️'}
                    </span>
                  </div>
                )}
                <div className="p-5 sm:p-6">
                  <h3 className="heading-md mb-2 group-hover:text-brand-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="body-sm mb-4 text-surface-600 line-clamp-2">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 group-hover:gap-2 transition-all">
                    Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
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