'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Globe, Star, Quote } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/states/EmptyState'
import { apiAssetUrl } from '@/lib/api/client'
import type { Service, Destination, Testimonial, SiteSettings } from '@/lib/types/api'
import { brandConfig } from '@/lib/brand'

const DESKTOP_FLIGHT_PATH = 'M 560 320 C 620 110 690 390 760 215 S 840 80 900 145'
const MOBILE_FLIGHT_PATH = 'M 185 105 C 220 45 255 150 286 92 S 330 45 365 80'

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
        className="relative isolate overflow-hidden bg-surface-900 py-24 sm:py-32 lg:py-40"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-45 mix-blend-overlay"
          style={{ backgroundImage: "url('/images/travel-hero-art.svg')" }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-surface-950/90 via-surface-950/70 to-surface-950/90 backdrop-blur-sm"
        />

        {/* Flight path SVGs */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full hidden sm:block opacity-60"
          viewBox="0 0 1000 500"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d={DESKTOP_FLIGHT_PATH}
            fill="none"
            stroke="currentColor"
            strokeDasharray="2 12"
            strokeLinecap="round"
            strokeOpacity="0.5"
            strokeWidth="2"
            className="text-brand-300"
          />
          <circle cx="560" cy="320" r="5" fill="currentColor" className="text-brand-400" fillOpacity="0.8" />
          <circle cx="900" cy="145" r="5" fill="currentColor" className="text-accent-400" fillOpacity="0.8" />
        </svg>

        {/* Mobile Flight path SVG */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full sm:hidden opacity-60"
          viewBox="0 0 400 600"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d={MOBILE_FLIGHT_PATH}
            fill="none"
            stroke="currentColor"
            strokeDasharray="2 10"
            strokeLinecap="round"
            strokeOpacity="0.5"
            strokeWidth="1.5"
            className="text-brand-300"
          />
          <circle cx="185" cy="105" r="4" fill="currentColor" className="text-brand-400" fillOpacity="0.8" />
          <circle cx="365" cy="80" r="4" fill="currentColor" className="text-accent-400" fillOpacity="0.8" />
        </svg>

        <div className="container relative z-10 min-h-[38rem] flex flex-col items-center justify-center py-20 sm:min-h-[52rem] lg:min-h-[64px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl w-full text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-brand-300 text-xs font-semibold tracking-wide uppercase mb-6 border border-white/20 shadow-lg"
            >
              <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
              Explore The World With Confidence
            </motion.div>

            <h1
              id="home-hero-title"
              className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-[-0.04em] text-white mb-6 drop-shadow-md"
            >
              {heroTitle}
            </h1>
            <p className="text-lg lg:text-xl text-white/90 font-medium mb-10 leading-relaxed max-w-2xl mx-auto drop-shadow">
              {heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/services">
                <Button
                  size="lg"
                  className="rounded-full shadow-xl shadow-brand-500/25 px-8 py-4 text-base transform transition-all duration-300 hover:scale-105"
                >
                  Explore Services <ArrowRight className="h-5 w-5 ml-1" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full border-white/80 bg-white/10 backdrop-blur-md text-white hover:border-white hover:bg-white/20 px-8 py-4 text-base shadow-sm transform transition-all duration-300 hover:scale-105"
                >
                  Get in Touch
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="section-header"
          >
            <Badge variant="primary" className="mb-4">
              Our Services
            </Badge>
            <h2 className="section-title">What We Offer</h2>
            <p className="section-subtitle">
              Professional travel and visa services tailored to your needs.
            </p>
          </motion.div>

          {services.length === 0 ? (
            <EmptyState
              title="No services available"
              description="Services will appear here once published."
            />
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, idx) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                >
                  <Link
                    href={`/services/${service.slug}`}
                    className="group block rounded-3xl border border-surface-200 bg-white shadow-sm overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-brand-300 hover:-translate-y-1.5 h-full flex flex-col justify-between"
                  >
                    <div>
                      {service.imageUrl ? (
                        <div className="aspect-[16/10] overflow-hidden bg-surface-100">
                          <img
                            src={apiAssetUrl(service.imageUrl) ?? service.imageUrl}
                            alt={service.imageAlt || service.title}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            loading="lazy"
                          />
                        </div>
                      ) : (
                        <div className="flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-brand-50 to-accent-50 rounded-t-3xl">
                          <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
                            {service.icon || '✈️'}
                          </span>
                        </div>
                      )}
                      <div className="p-6 sm:p-8">
                        <h3 className="heading-md mb-2 group-hover:text-brand-600 transition-colors">
                          {service.title}
                        </h3>
                        <p className="body-sm text-surface-600 line-clamp-2 leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </div>
                    <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-0">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 group-hover:gap-2.5 transition-all">
                        Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Destinations Section */}
      <section className="section bg-surface-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="section-header"
          >
            <Badge variant="accent" className="mb-4">
              Destinations
            </Badge>
            <h2 className="section-title">Explore the World</h2>
            <p className="section-subtitle">Curated destinations with expert local knowledge.</p>
          </motion.div>

          {destinations.length === 0 ? (
            <EmptyState
              title="No destinations available"
              description="Destinations will appear here once published."
            />
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {destinations.map((dest, idx) => (
                <motion.div
                  key={dest.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                >
                  <Link
                    href={`/destinations/${dest.slug}`}
                    className="group block rounded-3xl border border-surface-200 bg-white shadow-sm overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-brand-300 hover:-translate-y-1.5 h-full flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[4/3] overflow-hidden bg-surface-200 relative">
                        {dest.imageUrl ? (
                          <img
                            src={apiAssetUrl(dest.imageUrl) ?? dest.imageUrl}
                            alt={dest.imageAlt || dest.title}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            loading="lazy"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-50 to-accent-50">
                            <Globe className="h-12 w-12 text-brand-300" />
                          </div>
                        )}
                        {dest.price && (
                          <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-surface-950/80 backdrop-blur-md text-white font-semibold text-xs shadow-lg">
                            {dest.price}
                          </div>
                        )}
                      </div>
                      <div className="p-6 sm:p-8">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="heading-md group-hover:text-brand-600 transition-colors">
                            {dest.title}
                          </h3>
                          {dest.country && <Badge variant="neutral">{dest.country}</Badge>}
                        </div>
                        <p className="body-sm text-surface-600 line-clamp-2 leading-relaxed">
                          {dest.description}
                        </p>
                      </div>
                    </div>
                    <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-0">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 group-hover:gap-2.5 transition-all">
                        View details <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Testimonials Section */}
      {testimonials.length > 0 && (
        <section className="section bg-white">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="section-header"
            >
              <Badge variant="success" className="mb-4">
                Testimonials
              </Badge>
              <h2 className="section-title">What Our Travelers Say</h2>
              <p className="section-subtitle">
                Real experiences and stories from travelers who explored the world with us.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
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
                  <motion.div
                    key={t.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                    className="flex flex-col justify-between rounded-3xl border border-surface-200 bg-white p-6 sm:p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-xl relative"
                  >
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
                        <Quote className="w-8 h-8 text-brand-100" aria-hidden="true" />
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
                          className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white font-semibold text-sm flex items-center justify-center shrink-0 shadow-md shadow-brand-500/20"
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
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="section bg-gradient-to-br from-brand-600 via-brand-700 to-brand-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="container relative z-10 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="display-md text-white mb-4">Ready to Start Your Journey?</h2>
            <p className="body-lg text-brand-100 mb-8 max-w-2xl mx-auto leading-relaxed">
              Contact us today for a free consultation and let us help you plan your perfect trip.
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                variant="secondary"
                className="shadow-2xl hover:shadow-3xl transform transition-all duration-300 hover:scale-105 px-8 py-4 text-base rounded-full"
              >
                Get Started <ArrowRight className="w-5 h-5 ml-1" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
