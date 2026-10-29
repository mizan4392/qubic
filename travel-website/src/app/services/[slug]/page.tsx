import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { getPublicService } from '@/lib/api/content'
import { buildContentMetadata } from '@/lib/seo'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'

export const revalidate = 60

interface ServicePageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params
  const service = await getPublicService(slug)
  if (!service || service.published === false) notFound()
  return buildContentMetadata(service, `/services/${encodeURIComponent(service.slug)}`)
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params
  const service = await getPublicService(slug)
  if (!service || service.published === false) notFound()

  const content = service.content || {}
  const features = Array.isArray(content.features) ? (content.features as string[]) : []
  const requirements = Array.isArray(content.requirements) ? (content.requirements as string[]) : []
  const processingTime = typeof content.processingTime === 'string' ? content.processingTime : null

  return (
    <div>
      <section
        className="section bg-gradient-to-b from-brand-50 via-white to-surface-50"
        aria-labelledby="service-title"
      >
        <div className="container">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Services', path: '/services' },
              { name: service.title, path: `/services/${encodeURIComponent(service.slug)}` },
            ]}
          />
          <div className="max-w-4xl mx-auto">
            <Badge variant="primary" className="mb-4 inline-block">
              Service
            </Badge>
            <h1
              id="service-title"
              className="text-4xl lg:text-5xl font-bold text-surface-950 tracking-tight mb-4"
            >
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
          <h2 className="display-md text-white mb-4">Questions about this service?</h2>
          <p className="body-lg text-brand-100 mb-8 max-w-2xl mx-auto">
            Contact us with your question about this service.
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary">
              Contact <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
