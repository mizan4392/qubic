import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { ErrorState } from '@/components/states/ErrorState'
import { PUBLIC_API } from '@/lib/api/public'
import type { Service } from '@/lib/types/api'

export const revalidate = 60

interface ServicePageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params
  try {
    const service = await PUBLIC_API.serviceBySlug(slug)
    return {
      title: service.seoTitle || service.title,
      description: service.seoDescription || service.description || undefined,
      openGraph: {
        title: service.seoTitle || service.title,
        description: service.seoDescription || service.description || undefined,
        images: service.seoImage ? [service.seoImage] : undefined,
      },
      robots: { index: !service.noindex, follow: true },
    }
  } catch {
    return { title: 'Service Not Found' }
  }
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params
  let service: Service | null = null
  try {
    service = await PUBLIC_API.serviceBySlug(slug)
  } catch {
    return <ErrorState title="Unable to load service" />
  }

  if (!service) notFound()

  const content = service.content || {}
  const features = Array.isArray(content.features) ? (content.features as string[]) : []
  const requirements = Array.isArray(content.requirements) ? (content.requirements as string[]) : []
  const processingTime = typeof content.processingTime === 'string' ? content.processingTime : null

  return (
    <div>
      <section className="section bg-gradient-to-b from-brand-50 via-white to-surface-50" aria-labelledby="service-title">
        <div className="container">
          <Link href="/services" className="inline-flex items-center gap-2 text-surface-600 hover:text-brand-600 transition-colors duration-fast mb-8">
            <ArrowLeft className="w-5 h-5" /> Back to Services
          </Link>
          <div className="max-w-4xl mx-auto">
            <Badge variant="primary" className="mb-4 inline-block">Service</Badge>
            <h1 id="service-title" className="text-4xl lg:text-5xl font-bold text-surface-950 tracking-tight mb-4">
              {service.title}
            </h1>
            <p className="text-lg lg:text-xl text-surface-600 mb-8">{service.description}</p>
          </div>
        </div>
      </section>

      {(features.length > 0 || requirements.length > 0 || processingTime) && (
        <section className="section bg-white">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-8">
              {features.length > 0 && (
                <Card variant="padded">
                  <h2 className="heading-lg mb-4">What's Included</h2>
                  <ul className="space-y-3">
                    {features.map((f, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="body text-surface-700">{f}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              )}
              {requirements.length > 0 && (
                <Card variant="padded">
                  <h2 className="heading-lg mb-4">Requirements</h2>
                  <ul className="space-y-3">
                    {requirements.map((r, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-brand-600 flex-shrink-0 mt-0.5" />
                        <span className="body text-surface-700">{r}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              )}
            </div>
            {processingTime && (
              <div className="mt-8 text-center">
                <p className="body text-surface-600">
                  <strong>Processing Time:</strong> {processingTime}
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      <section className="section bg-gradient-to-r from-brand-600 via-brand-700 to-brand-800">
        <div className="container text-center">
          <h2 className="display-md text-white mb-4">Ready to Get Started?</h2>
          <p className="body-lg text-brand-100 mb-8 max-w-2xl mx-auto">
            Contact us for a free consultation.
          </p>
          <Link href="/contact"><Button size="lg" variant="secondary">
            Contact Us <ArrowRight className="w-5 h-5" />
          </Button></Link>
        </div>
      </section>
    </div>
  )
}
