import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, MapPin } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ErrorState } from '@/components/states/ErrorState'
import { PUBLIC_API } from '@/lib/api/public'
import type { GuideArticle } from '@/lib/types/api'

export const revalidate = 60

interface GuidePageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params
  try {
    const guide = await PUBLIC_API.guideBySlug(slug)
    return {
      title: guide.seoTitle || guide.title,
      description: guide.seoDescription || guide.description || undefined,
      openGraph: {
        title: guide.seoTitle || guide.title,
        description: guide.seoDescription || guide.description || undefined,
        images: guide.seoImage ? [guide.seoImage] : undefined,
      },
      robots: { index: !guide.noindex, follow: true },
    }
  } catch {
    return { title: 'Guide Not Found' }
  }
}

export default async function GuideDetailPage({ params }: GuidePageProps) {
  const { slug } = await params
  let guide: GuideArticle | null = null
  try {
    guide = await PUBLIC_API.guideBySlug(slug)
  } catch {
    return <ErrorState title="Unable to load guide" />
  }
  if (!guide) notFound()

  const content = guide.content || {}
  const sections = Array.isArray(content.sections) ? (content.sections as string[]) : []

  return (
    <div>
      <section className="section bg-gradient-to-b from-brand-50 via-white to-surface-50" aria-labelledby="guide-title">
        <div className="container">
          <Link href="/guides" className="inline-flex items-center gap-2 text-surface-600 hover:text-brand-600 transition-colors duration-fast mb-8">
            <ArrowLeft className="w-5 h-5" /> Back to Guides
          </Link>
          <div className="max-w-4xl mx-auto">
            <Badge variant="primary" className="mb-4 inline-block">Visa Guide</Badge>
            <h1 id="guide-title" className="text-4xl lg:text-5xl font-bold text-surface-950 tracking-tight mb-4">
              {guide.title}
            </h1>
            <p className="text-lg lg:text-xl text-surface-600 mb-8">{guide.description}</p>
            <div className="flex flex-wrap items-center gap-4">
              <Badge variant="primary" className="mb-4 inline-block">Visa Guide</Badge>
              <div className="flex items-center gap-4 text-sm text-surface-500">
                {guide.order !== undefined && (
                  <span className="flex items-center gap-1">
                    <span className="text-lg font-bold">{guide.order}</span>
                  </span>
                )}
                {guide.country && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    <span>{guide.country}</span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {sections.length > 0 && (
        <section className="section bg-white" aria-labelledby="toc-heading">
          <div className="container">
            <div className="grid lg:grid-cols-4 gap-8 lg:gap-12">
              <aside className="lg:col-span-1">
                <div className="bg-white border border-surface-200 rounded-xl p-6 sticky top-24">
                  <h3 className="heading-md mb-4">Table of Contents</h3>
                  <nav aria-label="Guide sections">
                    <ul className="space-y-2">
                      {sections.map((section, i) => (
                        <li key={section}>
                          <a
                            href={'#' + section.toLowerCase().replace(/\s+/g, '-')}
                            className="block py-2 px-3 rounded-lg text-sm text-surface-600 hover:bg-brand-50 hover:text-brand-600 transition-colors duration-fast font-medium"
                          >
                            {i + 1}. {section}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </aside>

              <div className="lg:col-span-3 space-y-12">
                {sections.map((section, sectionIndex) => (
                  <section key={section} id={section.toLowerCase().replace(/\s+/g, '-')} aria-labelledby={`${section.toLowerCase().replace(/\s+/g, '-')}-heading`}>
                    <h2 id={`${section.toLowerCase().replace(/\s+/g, '-')}-heading`} className="heading-lg mb-6 pb-3 border-b border-surface-200">
                      {sectionIndex + 1}. {section}
                    </h2>
                    {section === 'Requirements' && guide.requirements?.length > 0 && (
                      <div className="space-y-4">
                        <p className="text-surface-600 mb-6">Ensure you have all the following documents ready before starting your application:</p>
                        <div className="space-y-3">
                          {guide.requirements.map((req, i) => (
                            <div key={i} className="bg-white border border-surface-200 rounded-xl p-4">
                              <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600">
                                  <span className="text-xl font-bold">{i + 1}</span>
                                </div>
                                <div>
                                  <h4 className="font-semibold text-surface-900 mb-1">{req}</h4>
                                  <p className="text-sm text-surface-500">We'll help you prepare this document correctly</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {section === 'Application Process' && guide.steps?.length > 0 && (
                      <div className="space-y-6">
                        <p className="text-surface-600 mb-6">Follow these steps to submit a successful application:</p>
                        <div className="space-y-6">
                          {guide.steps.map((step, i) => (
                            <div key={i} className="bg-white border border-surface-200 rounded-xl p-6 flex items-start gap-6">
                              <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600">
                                <span className="text-2xl font-bold">{i + 1}</span>
                              </div>
                              <div>
                                <h3 className="heading-md mb-2">Step {i + 1}: {step}</h3>
                                <p className="text-surface-600">Detailed guidance and tips for this step will be provided during your consultation.</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </section>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {guide.faqs?.length > 0 && (
        <section className="section bg-surface-50" aria-labelledby="faq-heading">
          <div className="container">
            <div className="section-header">
              <Badge variant="success" className="mb-4">FAQ</Badge>
              <h2 id="faq-heading" className="text-3xl lg:text-4xl font-bold text-surface-950 mb-6">Frequently Asked Questions</h2>
              <p className="text-lg text-surface-600 max-w-2xl mx-auto">Quick answers to common questions about {guide.title.toLowerCase()}.</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2 max-w-4xl mx-auto">
              {guide.faqs.map((faq, i) => (
                <div key={i} className="bg-white border border-surface-200 rounded-2xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600">
                      <span className="text-xl font-bold">{i + 1}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="heading-sm mb-2">{faq.question}</h3>
                      <p className="text-surface-600">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-gradient-to-r from-brand-600 via-brand-700 to-brand-800 py-20" aria-labelledby="cta-heading">
        <div className="container text-center">
          <Badge variant="accent" className="mb-4 mx-auto">Need Help?</Badge>
          <h2 id="cta-heading" className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Still Have Questions About {guide.title}?
          </h2>
          <p className="text-lg text-brand-100 mb-10 max-w-2xl mx-auto">
            Our visa experts are here to help. Book a free consultation for personalized guidance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Link href="/contact"><Button size="lg" variant="secondary">Get Expert Help</Button></Link>
            </Link>
            <Link href="/guides">
              <Link href="/guides"><Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                Browse All Guides
              </Button></Link>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
