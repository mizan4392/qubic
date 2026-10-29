import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, MapPin, Star, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { ErrorState } from '@/components/states/ErrorState'
import { EmptyState } from '@/components/states/EmptyState'
import { PUBLIC_API } from '@/lib/api/public'
import type { Destination } from '@/lib/types/api'

export const revalidate = 60

interface DestinationPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: DestinationPageProps): Promise<Metadata> {
  const { slug } = await params
  try {
    const dest = await PUBLIC_API.destinationBySlug(slug)
    return {
      title: dest.seoTitle || dest.title,
      description: dest.seoDescription || dest.description || undefined,
      openGraph: {
        title: dest.seoTitle || dest.title,
        description: dest.seoDescription || dest.description || undefined,
        images: dest.seoImage ? [dest.seoImage] : undefined,
      },
      robots: { index: !dest.noindex, follow: true },
    }
  } catch {
    return { title: 'Destination Not Found' }
  }
}

export default async function DestinationDetailPage({ params }: DestinationPageProps) {
  const { slug } = await params
  let destination: Destination | null = null
  try {
    destination = await PUBLIC_API.destinationBySlug(slug)
  } catch {
    return <ErrorState title="Unable to load destination" />
  }
  if (!destination) notFound()

  return (
    <div>
      <section className="section bg-gradient-to-b from-brand-50 via-white to-surface-50" aria-labelledby="dest-title">
        <div className="container">
          <Link href="/destinations" className="inline-flex items-center gap-2 text-surface-600 hover:text-brand-600 transition-colors duration-fast mb-8">
            <ArrowLeft className="w-5 h-5" /> Back to Destinations
          </Link>
          <div className="max-w-4xl mx-auto">
            <Badge variant="primary" className="mb-4 inline-block">Destination</Badge>
            <h1 id="dest-title" className="text-4xl lg:text-5xl font-bold text-surface-950 tracking-tight mb-4">
              {destination.title}
            </h1>
            <p className="text-lg lg:text-xl text-surface-600 mb-8">{destination.description}</p>
            <div className="flex flex-wrap items-center gap-4">
              {destination.country && <Badge variant="accent">{destination.country}</Badge>}
              {destination.price && <span className="text-brand-600 font-semibold">{destination.price}</span>}
            </div>
          </div>
        </div>
      </section>

      {destination.imageUrl && (
        <section className="section bg-white">
          <div className="container">
            <div className="aspect-video bg-surface-200 rounded-2xl overflow-hidden">
              <img src={destination.imageUrl} alt={destination.title} className="w-full h-full object-cover" />
            </div>
          </div>
        </section>
      )}

      <section className="section bg-gradient-to-r from-brand-600 via-brand-700 to-brand-800">
        <div className="container text-center">
          <h2 className="display-md text-white mb-4">Ready to Visit {destination.title}?</h2>
          <p className="body-lg text-brand-100 mb-8 max-w-2xl mx-auto">
            Contact us for a personalized itinerary.
          </p>
          <Link href="/contact"><Button size="lg" variant="secondary">
            Plan Your Trip
          </Button></Link>
        </div>
      </section>
    </div>
  )
}
