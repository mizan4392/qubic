import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Globe, Shield, Clock, MapPin, Plane, Star, Quote } from 'lucide-react'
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

const DESKTOP_FLIGHT_PATH = 'M 560 320 C 620 110 690 390 760 215 S 840 80 900 145'
const MOBILE_FLIGHT_PATH = 'M 185 105 C 220 45 255 150 286 92 S 330 45 365 80'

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
      <section
        aria-labelledby="home-hero-title"
        className="relative isolate overflow-hidden bg-surface-950"
      >
      {/* Hero background image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/coastal-hero.jpg')" }}
      />
      {/* Gradient overlay for text readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-surface-950/80 via-surface-950/50 to-surface-950/80"
      />
      {/* Animated desktop flight path */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden sm:block"
        viewBox="0 0 1000 500"
        preserveAspectRatio="none"
      >
        <path
          d={DESKTOP_FLIGHT_PATH}
          fill="none"
          stroke="currentColor"
          strokeDasharray="2 12"
          strokeLinecap="round"
          strokeOpacity="0.5"
          strokeWidth="2"
        />
        <circle cx="560" cy="320" r="5" fill="currentColor" fillOpacity="0.8" />
        <circle cx="900" cy="145" r="5" fill="currentColor" fillOpacity="0.8" />
        <g className="motion-reduce:hidden">
          <animateMotion
            dur="18s"
            fill="freeze"
            path={DESKTOP_FLIGHT_PATH}
            rotate="auto"
          />
          <animate
            attributeName="opacity"
            dur="18s"
            fill="freeze"
            keyTimes="0;0.08;1"
            values="0;1;1"
          />
          <g transform="translate(-14 -14)">
            <Plane size={28} strokeWidth={1.8} />
          </g>
        </g>
        <g
          className="hidden motion-reduce:block"
          transform="translate(900 145) rotate(24)"
        >
          <g transform="translate(-14 -14)">
            <Plane size={28} strokeWidth={1.8} />
          </g>
        </g>
      </svg>
      {/* Static mobile plane (no animation in reduced motion) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full sm:hidden"
        viewBox="0 0 400 600"
        preserveAspectRatio="none"
      >
        <path
          d={MOBILE_FLIGHT_PATH}
          fill="none"
          stroke="currentColor"
          strokeDasharray="2 10"
          strokeLinecap="round"
          strokeOpacity="0.5"
          strokeWidth="1.5"
        />
        <circle cx="185" cy="105" r="4" fill="currentColor" fillOpacity="0.8" />
        <circle cx="365" cy="80" r="4" fill="currentColor" fillOpacity="0.8" />
        <g className="motion-reduce:hidden">
          <animateMotion
            dur="14s"
            fill="freeze"
            path={MOBILE_FLIGHT_PATH}
            rotate="auto"
          />
          <animate
            attributeName="opacity"
            dur="14s"
            fill="freeze"
            keyTimes="0;0.08;1"
            values="0;1;1"
          />
          <g transform="translate(-12 -12)">
            <Plane size={24} strokeWidth={1.8} />
          </g>
        </g>
        <g
          className="hidden motion-reduce:block"
          transform="translate(365 80) rotate(24)"
        >
          <g transform="translate(-12 -12)">
            <Plane size={24} strokeWidth={1.8} />
          </g>
        </g>
      </svg>
      {/* Hero content */}
      <div className="container relative z-10 min-h-[36rem] flex flex-col items-center py-16 sm:min-h-[52rem] sm:py-20 lg:min-h-[64rem]">
        <div className="max-w-4xl w-full text-center">
          <h1
            id="home-hero-title"
            className="mt-0 max-w-[15ch] text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-[-0.04em] text-white mb-6"
          >
            {heroTitle}
          </h1>
          <p className="text-lg lg:text-xl text-white/80 mb-8 leading-relaxed max-w-2xl mx-auto">
            {heroSubtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/services" className="sm:w-auto">
              <Button
                size="lg"
                fullWidth={false}
                className="min-h-14 rounded-full shadow-lg shadow-surface-950/20"
              >
                Explore Services <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/contact" className="sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                fullWidth={false}
                className="min-h-14 rounded-full border-white/80 bg-white/5 text-white hover:border-white hover:bg-white/15 hover:text-white"
              >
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
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  className="group block rounded-2xl border border-surface-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg hover:border-brand-300 hover:-translate-y-1"
                >
                  {service.imageUrl ? (
                    <div className="aspect-[16/10] overflow-hidden rounded-t-2xl bg-surface-100">
                      <img
                        src={apiAssetUrl(service.imageUrl) ?? service.imageUrl}
                        alt={service.imageAlt || service.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-brand-50 to-accent-50 rounded-t-2xl">
                      <span className="text-5xl">{service.icon || '✈️'}</span>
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

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="section bg-white">
          <div className="container">
            <div className="section-header">
              <Badge variant="success" className="mb-4">
                Testimonials
              </Badge>
              <h2 className="section-title">What Our Travelers Say</h2>
              <p className="section-subtitle">
                Real experiences and stories from travelers who explored the world with us.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => {
                const initials = t.name
                  ? t.name
                      .split(' ')
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join('')
                      .toUpperCase()
                  : 'TR'

                return (
                  <div
                    key={t.id}
                    className="flex flex-col justify-between rounded-2xl border border-surface-200 bg-white p-6 sm:p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg relative"
                  >
                    <div>
                      {/* Quote icon & Star Rating */}
                      <div className="flex items-center justify-between mb-5">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: Math.min(Math.max(t.rating || 5, 1), 5) }).map((_, i) => (
                            <Star
                              key={i}
                              className="w-4 h-4 fill-amber-400 text-amber-400"
                              aria-hidden="true"
                            />
                          ))}
                          {(t.rating || 5) < 5 &&
                            Array.from({ length: 5 - (t.rating || 5) }).map((_, i) => (
                              <Star
                                key={`empty-${i}`}
                                className="w-4 h-4 text-surface-200"
                                aria-hidden="true"
                              />
                            ))}
                        </div>
                        <Quote className="w-8 h-8 text-brand-100" aria-hidden="true" />
                      </div>

                      {/* Testimonial Text */}
                      <p className="text-surface-700 text-base leading-relaxed mb-6 italic">
                        &ldquo;{t.text}&rdquo;
                      </p>
                    </div>

                    {/* Author Info */}
                    <div className="flex items-center gap-3.5 pt-5 border-t border-surface-100">
                      {t.imageUrl ? (
                        <img
                          src={apiAssetUrl(t.imageUrl) ?? t.imageUrl}
                          alt={t.name}
                          className="w-11 h-11 rounded-full object-cover ring-2 ring-brand-100"
                          loading="lazy"
                        />
                      ) : (
                        <div
                          className="w-11 h-11 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white font-semibold text-sm flex items-center justify-center shrink-0 shadow-sm"
                          aria-hidden="true"
                        >
                          {initials}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="font-semibold text-surface-950 text-sm truncate">
                          {t.name}
                        </p>
                        {t.role && (
                          <p className="text-xs text-surface-500 truncate mt-0.5">
                            {t.role}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section bg-gradient-to-br from-brand-600 via-brand-700 to-brand-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="container relative z-10 text-center">
          <h2 className="display-md text-white mb-4">Ready to Start Your Journey?</h2>
          <p className="body-lg text-brand-100 mb-8 max-w-2xl mx-auto">
            Contact us today for a free consultation and let us help you plan your perfect trip.
          </p>
          <Link href="/contact">
            <Button
              size="lg"
              variant="secondary"
              className="shadow-xl hover:shadow-2xl transform transition-all duration-300 hover:scale-105"
            >
              Get Started <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </>
  )
}
