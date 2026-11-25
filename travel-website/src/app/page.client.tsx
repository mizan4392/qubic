'use client'
import Link from 'next/link'
import { ArrowRight, Globe, Star, Quote, MapPin, Clock, Plane } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/states/EmptyState'
import { apiAssetUrl } from '@/lib/api/client'
import type { Service, Destination, Testimonial, SiteSettings } from '@/lib/types/api'
import { brandConfig } from '@/lib/brand'

interface HomeClientProps {
  settings: SiteSettings | null
  services: Service[]
  destinations: Destination[]
  testimonials: Testimonial[]
}

export function HomeClient({ settings, services, destinations, testimonials }: HomeClientProps) {
  const heroTitle = settings?.heroTitle || brandConfig.tagline
  const heroSubtitle = settings?.heroSubtitle || brandConfig.description

  return (
    <>
      {/* Hero Section */}
      <section
        aria-labelledby="home-hero-title"
        className="relative isolate overflow-hidden bg-surface-950 size-full min-h-screen [&:not(safari)]:env-safe-area-inset-top-[env(safe-area-inset-top)]"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 size-full bg-[url('/images/travel-visa-hero-1672.webp')] bg-cover bg-center bg-no-repeat"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 size-full bg-gradient-to-b from-surface-950/60 via-surface-950/30 to-surface-950/80"
        />

        <div className="container relative z-10 size-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 lg:pt-28">
          <div className="max-w-5xl w-full text-center px-4 min-w-0 animate-fade-in animate-slide-up stagger-2">
            <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-accent-500/10 backdrop-blur-sm border border-accent-500/30 text-accent-100 text-xs font-semibold tracking-wider uppercase shadow-lg shadow-accent/20 stagger-1 animate-fade-in animate-slide-up">
              <Plane className="w-3.5 h-3.5 text-accent-200" />
              Explore The World With Confidence
            </div>

            <h1
              id="home-hero-title"
              className="display-xl text-white mb-4 tracking-[-0.03em] animate-fade-in animate-slide-up stagger-3"
            >
              {heroTitle}
            </h1>
            <p className="text-lg lg:text-xl text-white/80 font-medium mb-10 leading-relaxed max-w-2xl mx-auto animate-fade-in animate-slide-up stagger-4">
              {heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center animate-fade-in animate-slide-up stagger-5">
              <Link href="/services">
                <Button
                  size="lg"
                  variant="primary"
                  className="rounded-full shadow-brand px-10 py-4 text-base"
                >
                  Explore Services <ArrowRight className="w-5 h-5 ml-1" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full border-white/80 bg-white/10 backdrop-blur-md text-white hover:border-white hover:bg-white/20 shadow-sm px-10 py-4 text-base"
                >
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative isolate overflow-hidden bg-white py-12 sm:py-16 border-t border-surface-200/50">
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 to-transparent pointer-events-none" />
        <div className="container relative z-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-12 border-y border-surface-200/60 py-8 sm:py-12 animate-fade-in animate-slide-up stagger-1">
            <div className="text-center stagger-2 animate-fade-in animate-slide-up">
              <div className="text-3xl lg:text-4xl font-bold text-surface-950 font-[family-name:var(--font-display)] mb-1">
                150+
              </div>
              <p className="text-surface-500 text-sm font-medium uppercase tracking-wider">
                Destinations
              </p>
            </div>
            <div className="text-center stagger-3 animate-fade-in animate-slide-up">
              <div className="text-3xl lg:text-4xl font-bold text-surface-950 font-[family-name:var(--font-display)] mb-1">
                98%
              </div>
              <p className="text-surface-500 text-sm font-medium uppercase tracking-wider">
                Visa Approval Rate
              </p>
            </div>
            <div className="text-center stagger-4 animate-fade-in animate-slide-up">
              <div className="text-3xl lg:text-4xl font-bold text-surface-950 font-[family-name:var(--font-display)] mb-1">
                24h
              </div>
              <p className="text-surface-500 text-sm font-medium uppercase tracking-wider">
                Support
              </p>
            </div>
            <div className="text-center stagger-5 animate-fade-in animate-slide-up">
              <div className="text-3xl lg:text-4xl font-bold text-surface-950 font-[family-name:var(--font-display)] mb-1">
                50+
              </div>
              <p className="text-surface-500 text-sm font-medium uppercase tracking-wider">
                Countries
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section bg-surface-50">
        <div className="container">
          <div className="section-header animate-fade-in animate-slide-up stagger-1">
            <Badge variant="primary" className="mb-4 stagger-2 animate-fade-in animate-slide-up">
              Our Services
            </Badge>
            <h2 className="section-title stagger-3 animate-fade-in animate-slide-up">
              What We Offer
            </h2>
            <p className="section-subtitle stagger-4 animate-fade-in animate-slide-up">
              Professional travel and visa services tailored to your needs.
            </p>
          </div>

          {services.length === 0 ? (
            <EmptyState
              title="No services available"
              description="Services will appear here once published."
            />
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 animate-fade-in animate-slide-up stagger-5">
              {services.map((service, idx) => (
                <div
                  key={service.id}
                  className="animate-fade-in animate-slide-up"
                  style={{ animationDelay: `${0.08 * (idx + 1)}s` }}
                >
                  <Card
                    variant="interactive"
                    className="h-full flex flex-col overflow-hidden stagger-1 animate-fade-in animate-slide-up"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-surface-100">
                      {service.imageUrl ? (
                        <img
                          src={apiAssetUrl(service.imageUrl) ?? service.imageUrl}
                          alt={service.imageAlt || service.title}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-50 to-accent-50 rounded-t-3xl">
                          <span className="text-5xl group-hover:scale-110 transition-transform duration-300">
                            {service.icon || '✈️'}
                          </span>
                        </div>
                      )}
                      {Boolean((service as unknown as Record<string, unknown>).featured) && (
                        <div className="absolute top-4 left-4 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-600 text-white text-xs font-semibold shadow-brand">
                          <span
                            className="w-2 h-2 rounded-full bg-green-400 animate-pulse"
                            aria-hidden="true"
                          />
                          Featured
                        </div>
                      )}
                    </div>
                    <div className="p-6 sm:p-8 flex-1 flex flex-col">
                      <div className="flex items-center gap-2 mb-3">
                        <h3 className="heading-md group-hover:text-brand-600 transition-colors">
                          {service.title}
                        </h3>
                        {Boolean((service as unknown as Record<string, unknown>).featured) && (
                          <Badge variant="accent" size="sm">
                            Popular
                          </Badge>
                        )}
                      </div>
                      <p className="body-sm text-surface-600 line-clamp-3 leading-relaxed flex-1">
                        {service.description}
                      </p>
                    </div>
                    <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-0">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 group-hover:gap-2.5 transition-gap duration-150 ease-out"
                      >
                        Learn more <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Destinations Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-header animate-fade-in animate-slide-up stagger-1">
            <Badge variant="accent" className="mb-4 stagger-2 animate-fade-in animate-slide-up">
              Destinations
            </Badge>
            <h2 className="section-title stagger-3 animate-fade-in animate-slide-up">
              Explore the World
            </h2>
            <p className="section-subtitle stagger-4 animate-fade-in animate-slide-up">
              Curated destinations with expert local knowledge.
            </p>
          </div>

          {destinations.length === 0 ? (
            <EmptyState
              title="No destinations available"
              description="Destinations will appear here once published."
            />
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 animate-fade-in animate-slide-up stagger-5">
              {destinations.map((dest, idx) => (
                <div
                  key={dest.id}
                  className="animate-fade-in animate-slide-up"
                  style={{ animationDelay: `${0.08 * (idx + 1)}s` }}
                >
                  <Card
                    variant="interactive"
                    className="h-full flex flex-col overflow-hidden stagger-1 animate-fade-in animate-slide-up"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-surface-200 group">
                      {dest.imageUrl ? (
                        <img
                          src={apiAssetUrl(dest.imageUrl) ?? dest.imageUrl}
                          alt={dest.imageAlt || dest.title}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-50 to-accent-50">
                          <Globe className="h-12 w-12 text-brand-300" />
                        </div>
                      )}
                      <div className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-full bg-surface-950/85 backdrop-blur-md text-white font-semibold text-xs shadow-lg">
                        {dest.price}
                      </div>
                      <div className="absolute bottom-4 left-4 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-surface-900 text-xs font-semibold shadow-sm border border-white/60">
                        <MapPin className="w-3 h-3 text-accent-500" />
                        {dest.country}
                      </div>
                    </div>
                    <div className="p-6 sm:p-8 flex-1 flex flex-col">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="heading-md group-hover:text-brand-600 transition-colors">
                          {dest.title}
                        </h3>
                        {Boolean((dest as unknown as Record<string, unknown>).duration) && (
                          <Badge variant="neutral" size="sm">
                            {String((dest as unknown as Record<string, unknown>).duration)}
                          </Badge>
                        )}
                      </div>
                      <p className="body-sm text-surface-600 line-clamp-2 leading-relaxed mb-4">
                        {dest.description}
                      </p>
                      <div className="mt-auto">
                        <Link
                          href={`/destinations/${dest.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 group-hover:gap-2.5 transition-gap duration-150 ease-out"
                        >
                          View details <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Testimonials Section */}
      {/* {testimonials.length > 0 && (
        <section className="section bg-surface-50">
          <div className="container">
            <div className="section-header animate-fade-in animate-slide-up stagger-1">
              <Badge variant="success" className="mb-4 stagger-2 animate-fade-in animate-slide-up">
                Testimonials
              </Badge>
              <h2 className="section-title stagger-3 animate-fade-in animate-slide-up">
                What Our Travelers Say
              </h2>
              <p className="section-subtitle stagger-4 animate-fade-in animate-slide-up">
                Real experiences and stories from travelers who explored the world with us.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 animate-fade-in animate-slide-up stagger-5">
              {testimonials.map((t, idx) => {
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
                    className="animate-fade-in animate-slide-up stagger-6"
                    style={{ animationDelay: `${0.08 * (idx + 1)}s` }}
                  >
                    <div className="flex flex-col justify-between rounded-3xl border border-surface-200 bg-white p-6 sm:p-8 shadow-travel-md transition-transform transition-borders transition-shadow duration-300 ease-out hover:-translate-y-2 hover:border-brand-300 hover:shadow-travel-xl relative stagger-7 animate-fade-in animate-slide-up">
                      <div>
                        <div className="flex items-center justify-between mb-5">
                          <div className="flex items-center gap-1">
                            {Array.from({ length: Math.min(Math.max(t.rating || 5, 1), 5) }).map((_, i) => (
                              <Star
                                key={i}
                                className="w-4 h-4 fill-amber-400 text-amber-400"
                                aria-hidden="true"
                              />
                            ))}
                          </div>
                          <Quote className="w-7 h-7 text-brand-100" aria-hidden="true" />
                        </div>

                        <p className="text-surface-700 text-base leading-relaxed mb-6 italic">
                          &ldquo;{t.text}&rdquo;
                        </p>
                      </div>

                      <div className="flex items-center gap-3.5 pt-5 border-t border-surface-100">
                        {t.imageUrl ? (
                          <img
                            src={apiAssetUrl(t.imageUrl) ?? t.imageUrl}
                            alt={t.name}
                            className="w-12 h-12 rounded-full object-cover ring-2 ring-brand-100 shadow-sm"
                            loading="lazy"
                          />
                        ) : (
                          <div
                            className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white font-semibold text-sm flex items-center justify-center shrink-0 shadow-md shadow-brand/20"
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
                  </div>
             
              ))}
            </div>
          </div>
        </section>
      )} */}

      {/* Testimonials Section */}
      {testimonials.length > 0 && (
        <section className="section bg-surface-50">
          <div className="container">
            <div className="section-header animate-fade-in animate-slide-up stagger-1">
              <Badge variant="success" className="mb-4 stagger-2 animate-fade-in animate-slide-up">
                Testimonials
              </Badge>
              <h2 className="section-title stagger-3 animate-fade-in animate-slide-up">
                What Our Travelers Say
              </h2>
              <p className="section-subtitle stagger-4 animate-fade-in animate-slide-up">
                Real experiences and stories from travelers who explored the world with us.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 animate-fade-in animate-slide-up stagger-5">
              {testimonials.map((t, idx) => {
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
                    className="animate-fade-in animate-slide-up stagger-6"
                    style={{ animationDelay: `${0.08 * (idx + 1)}s` }}
                  >
                    <div className="flex flex-col justify-between rounded-3xl border border-surface-200 bg-white p-6 sm:p-8 shadow-travel-md transition-transform transition-borders transition-shadow duration-300 ease-out hover:-translate-y-2 hover:border-brand-300 hover:shadow-travel-xl relative stagger-7 animate-fade-in animate-slide-up">
                      <div>
                        <div className="flex items-center justify-between mb-5">
                          <div className="flex items-center gap-1">
                            {Array.from({
                              length: Math.min(Math.max(t.rating || 5, 1), 5),
                            }).map((_, i) => (
                              <Star
                                key={i}
                                className="w-4 h-4 fill-amber-400 text-amber-400"
                                aria-hidden="true"
                              />
                            ))}
                          </div>
                          <Quote className="w-7 h-7 text-brand-100" aria-hidden="true" />
                        </div>

                        <p className="text-surface-700 text-base leading-relaxed mb-6 italic">
                          &ldquo;{t.text}&rdquo;
                        </p>
                      </div>

                      <div className="flex items-center gap-3.5 pt-5 border-t border-surface-100">
                        {t.imageUrl ? (
                          <img
                            src={apiAssetUrl(t.imageUrl) ?? t.imageUrl}
                            alt={t.name}
                            className="w-12 h-12 rounded-full object-cover ring-2 ring-brand-100 shadow-sm"
                            loading="lazy"
                          />
                        ) : (
                          <div
                            className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white font-semibold text-sm flex items-center justify-center shrink-0 shadow-md shadow-brand/20"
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
                            <p className="text-xs text-surface-500 truncate mt-0.5">{t.role}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="section relative isolate overflow-hidden bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900">
        <div
          aria-hidden="true"
          className="absolute inset-0 size-full bg-[url('/images/travel-visa-hero-1672.webp')] bg-cover bg-center bg-no-repeat opacity-10 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900/90 via-transparent to-transparent" />
        <div className="container relative z-10 text-center max-w-4xl mx-auto">
          <div className="animate-fade-in animate-slide-up stagger-1">
            <h2 className="display-md text-white mb-4 stagger-2 animate-fade-in animate-slide-up">
              Ready to Start Your Journey?
            </h2>
            <p className="body-lg text-brand-100 mb-10 max-w-2xl mx-auto leading-relaxed stagger-3 animate-fade-in animate-slide-up">
              Contact us today for a free consultation and let us help you plan your perfect trip.
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                variant="accent"
                className="rounded-full shadow-accent px-10 py-4 text-base stagger-4 animate-fade-in animate-slide-up"
              >
                Get Started <ArrowRight className="w-5 h-5 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
