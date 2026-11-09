import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Globe, Shield, Clock, MapPin, Star } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/states/EmptyState'
import { ErrorState } from '@/components/states/ErrorState'
import { PUBLIC_API } from '@/lib/api/public'
import { brandConfig } from '@/lib/brand'
import { getPublicSiteSettings } from '@/lib/api/content'
import { canonicalUrl } from '@/lib/seo'
import { apiAssetUrl } from '@/lib/api/client'
import type { SiteSettings, Service, Destination, Testimonial } from '@/lib/types/api'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getPublicSiteSettings()
  const siteName = settings?.siteName?.trim()
  const title = settings?.seoTitle?.trim() || siteName || 'Travel information'
  const description =
    settings?.seoDescription?.trim() ||
    settings?.tagline?.trim() ||
    'Travel information and services.'

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: canonicalUrl('/') },
    openGraph: {
      type: 'website',
      url: canonicalUrl('/'),
      title,
      description,
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: 'Travel information, services, destinations, and guides',
        },
      ],
      ...(siteName ? { siteName } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
  }
}

async function loadHomepage() {
  try {
    const [settings, servicesRes, destinationsRes, testimonialsRes] = await Promise.allSettled([
      PUBLIC_API.siteSettings(),
      PUBLIC_API.services(1, 6),
      PUBLIC_API.destinations(1, 6),
      PUBLIC_API.testimonials(1, 6),
    ])
    return { settings, servicesRes, destinationsRes, testimonialsRes }
  } catch (error) {
    return { error }
  }
}

export default async function HomePage() {
  const result = await loadHomepage()

  if ('error' in result) {
    return <ErrorState title="Unable to load homepage" description="Please try again later." />
  }

  const { settings, servicesRes, destinationsRes, testimonialsRes } = result

  const siteSettings: SiteSettings | null = settings.status === 'fulfilled' ? settings.value : null
  const services: Service[] =
    servicesRes.status === 'fulfilled'
      ? servicesRes.value.items.filter((service) => service.published !== false)
      : []
  const destinations: Destination[] =
    destinationsRes.status === 'fulfilled'
      ? destinationsRes.value.items.filter((destination) => destination.published !== false)
      : []
  const testimonials: Testimonial[] =
    testimonialsRes.status === 'fulfilled' ? testimonialsRes.value.items : []

  const heroTitle = siteSettings?.heroTitle || brandConfig.tagline
  const heroSubtitle = siteSettings?.heroSubtitle || brandConfig.description

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-surface-50">
        <div className="container section">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="primary" className="mb-4">
              Travel information
            </Badge>
            <h1 className="display-xl text-surface-950 mb-6">{heroTitle}</h1>
            <p className="body-lg text-surface-600 mb-8">{heroSubtitle}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/services">
                <Button size="lg">
                  Explore Services <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-header">
            <Badge variant="primary" className="mb-4">
              Our Services
            </Badge>
            <h2 className="section-title">What We Offer</h2>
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
            <div className="grid-auto-fit-md">
              {services.map((service) => (
                <Card
                  key={service.id}
                  variant="hover"
                  className={service.imageUrl ? 'overflow-hidden' : 'p-6'}
                >
                  {service.imageUrl ? (
                    <>
                      <img
                        src={apiAssetUrl(service.imageUrl) ?? service.imageUrl}
                        alt={service.imageAlt || service.title}
                        className="aspect-[16/10] w-full object-cover"
                        loading="lazy"
                      />
                      <div className="p-5 sm:p-6">
                        <h3 className="heading-md mb-2">{service.title}</h3>
                        <p className="body-sm mb-4 text-surface-600">{service.description}</p>
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700"
                        >
                          Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="text-3xl mb-4">{service.icon || '✈️'}</div>
                      <h3 className="heading-md mb-2">{service.title}</h3>
                      <p className="body-sm text-surface-600 mb-4">{service.description}</p>
                      <Link
                        href={`/services/${service.slug}`}
                        className="text-brand-600 hover:text-brand-700 font-medium text-sm inline-flex items-center gap-1"
                      >
                        Learn more <ArrowRight className="w-4 h-4" />
                      </Link>
                    </>
                  )}
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Destinations */}
      <section className="section bg-surface-50">
        <div className="container">
          <div className="section-header">
            <Badge variant="accent" className="mb-4">
              Destinations
            </Badge>
            <h2 className="section-title">Explore the World</h2>
            <p className="section-subtitle">Curated destinations with expert local knowledge.</p>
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
                    {dest.price && (
                      <p className="text-brand-600 font-semibold mb-2">{dest.price}</p>
                    )}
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
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="section bg-white">
          <div className="container">
            <div className="section-header">
              <Badge variant="success" className="mb-4">
                Testimonials
              </Badge>
              <h2 className="section-title">What Our Travelers Say</h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => (
                <Card key={t.id} variant="padded">
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="body-sm text-surface-600 mb-4">&ldquo;{t.text}&rdquo;</p>
                  <div>
                    <p className="font-semibold text-surface-900">{t.name}</p>
                    {t.role && <p className="body-sm text-surface-500">{t.role}</p>}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section bg-gradient-to-r from-brand-600 via-brand-700 to-brand-800">
        <div className="container text-center">
          <h2 className="display-md text-white mb-4">Ready to Start Your Journey?</h2>
          <p className="body-lg text-brand-100 mb-8 max-w-2xl mx-auto">
            Contact us today for a free consultation and let us help you plan your perfect trip.
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary">
              Get Started <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </>
  )
}
