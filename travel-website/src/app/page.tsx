import type { Metadata } from 'next'
import { PUBLIC_API } from '@/lib/api/public'
import { getPublicSiteSettings } from '@/lib/api/content'
import { canonicalUrl } from '@/lib/seo'
import type { SiteSettings, Service, Destination, Testimonial } from '@/lib/types/api'
import { HomeClient } from './page.client'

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
    return (
      <div className="section text-center py-24">
        <h1 className="text-2xl font-bold text-surface-900 mb-2">Unable to load homepage</h1>
        <p className="text-surface-600">Please try again later.</p>
      </div>
    )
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

  return (
    <HomeClient
      settings={siteSettings}
      services={services}
      destinations={destinations}
      testimonials={testimonials}
    />
  )
}
