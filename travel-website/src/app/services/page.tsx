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
  let services: Service[] = []
  try {
    const res = await PUBLIC_API.services(1, 100)
    services = res.items.filter((service) => service.published !== false)
  } catch {
    services = []
  }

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
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link key={service.id} href={`/services/${service.slug}`} className="group block">
                <Card variant="interactive" className="h-full flex flex-col overflow-hidden">
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface-100">
                    {service.imageUrl ? (
                      <img
                        src={apiAssetUrl(service.imageUrl) ?? service.imageUrl}
                        alt={service.imageAlt || service.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-50 to-accent-50 rounded-t-3xl">
                        <span className="text-5xl group-hover:scale-110 transition-transform duration-300">
                          {service.icon || '✈️'}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-6 sm:p-8 flex-1 flex flex-col">
                    <h3 className="heading-md mb-2 group-hover:text-brand-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="body-sm text-surface-600 line-clamp-3 leading-relaxed flex-1">
                      {service.description}
                    </p>
                  </div>
                  <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-0">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 group-hover:gap-2.5 transition-gap duration-150 ease-out">
                      Learn more <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
