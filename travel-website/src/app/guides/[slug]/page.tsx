import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { MapPin } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { getPublicGuide } from '@/lib/api/content'
import { buildContentMetadata } from '@/lib/seo'
import { buildArticleStructuredData } from '@/lib/structured-data'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { JsonLd } from '@/components/seo/JsonLd'

export const revalidate = 60

interface GuidePageProps {
  params: Promise<{ slug: string }>
}

interface GuideSection {
  title: string
  content?: string
  items?: string[]
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params
  const guide = await getPublicGuide(slug)
  if (!guide || guide.published === false) notFound()
  return buildContentMetadata(guide, `/guides/${encodeURIComponent(guide.slug)}`, 'article')
}

export default async function GuideDetailPage({ params }: GuidePageProps) {
  const { slug } = await params
  const guide = await getPublicGuide(slug)
  if (!guide || guide.published === false) notFound()

  const content = guide.content || {}
  const sections: GuideSection[] = Array.isArray(content.sections)
    ? content.sections
        .map((section): GuideSection | null => {
          if (typeof section === 'string') return { title: section }
          if (section && typeof section === 'object') {
            const entry = section as { title?: unknown; content?: unknown; items?: unknown }
            return {
              title: typeof entry.title === 'string' ? entry.title : '',
              ...(typeof entry.content === 'string' ? { content: entry.content } : {}),
              ...(Array.isArray(entry.items)
                ? { items: entry.items.filter((item): item is string => typeof item === 'string') }
                : {}),
            }
          }
          return null
        })
        .filter((section): section is GuideSection => section !== null)
        .filter((section) => section.title.trim().length > 0)
    : []
  const introduction = typeof content.introduction === 'string' ? content.introduction : ''

  return (
    <div>
      <JsonLd
        data={buildArticleStructuredData(guide, `/guides/${encodeURIComponent(guide.slug)}`)}
      />
      <section
        className="section bg-gradient-to-b from-brand-50 via-white to-surface-50"
        aria-labelledby="guide-title"
      >
        <div className="container">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Guides', path: '/guides' },
              { name: guide.title, path: `/guides/${encodeURIComponent(guide.slug)}` },
            ]}
          />
          <div className="max-w-4xl mx-auto">
            <Badge variant="primary" className="mb-4 inline-block">
              Visa Guide
            </Badge>
            <h1
              id="guide-title"
              className="text-4xl lg:text-5xl font-bold text-surface-950 tracking-tight mb-4"
            >
              {guide.title}
            </h1>
            <p className="text-lg lg:text-xl text-surface-600 mb-8">{guide.description}</p>
            <div className="flex flex-wrap items-center gap-4">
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

      {introduction && (
        <section className="section bg-white">
          <div className="container max-w-4xl">
            <p className="whitespace-pre-wrap text-lg leading-8 text-surface-700">{introduction}</p>
          </div>
        </section>
      )}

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
                        <li key={`${section.title}-${i}`}>
                          <a
                            href={'#' + section.title.toLowerCase().replace(/\s+/g, '-')}
                            className="block py-2 px-3 rounded-lg text-sm text-surface-600 hover:bg-brand-50 hover:text-brand-600 transition-colors duration-fast font-medium"
                          >
                            {i + 1}. {section.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </aside>

              <div className="lg:col-span-3 space-y-12">
                {sections.map((section, sectionIndex) => (
                  <section
                    key={`${section.title}-${sectionIndex}`}
                    id={section.title.toLowerCase().replace(/\s+/g, '-')}
                    aria-labelledby={`${section.title.toLowerCase().replace(/\s+/g, '-')}-heading`}
                  >
                    <h2
                      id={`${section.title.toLowerCase().replace(/\s+/g, '-')}-heading`}
                      className="heading-lg mb-6 pb-3 border-b border-surface-200"
                    >
                      {sectionIndex + 1}. {section.title}
                    </h2>
                    {section.content && (
                      <p className="mb-6 whitespace-pre-wrap text-surface-700">{section.content}</p>
                    )}
                    {section.items && section.items.length > 0 && (
                      <ul className="mb-6 list-disc space-y-2 pl-6 text-surface-700">
                        {section.items.map((item, index) => (
                          <li key={`${item}-${index}`}>{item}</li>
                        ))}
                      </ul>
                    )}
                    {section.title === 'Requirements' && guide.requirements?.length > 0 && (
                      <div className="space-y-4">
                        <p className="text-surface-600 mb-6">
                          Review the listed requirements before proceeding with your application.
                        </p>
                        <div className="space-y-3">
                          {guide.requirements.map((req, i) => (
                            <div
                              key={i}
                              className="bg-white border border-surface-200 rounded-xl p-4"
                            >
                              <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600">
                                  <span className="text-xl font-bold">{i + 1}</span>
                                </div>
                                <div>
                                  <h4 className="font-semibold text-surface-900 mb-1">{req}</h4>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {section.title === 'Application Process' && guide.steps?.length > 0 && (
                      <div className="space-y-6">
                        <p className="text-surface-600 mb-6">
                          The listed steps describe the process for this guide.
                        </p>
                        <div className="space-y-6">
                          {guide.steps.map((step, i) => (
                            <div
                              key={i}
                              className="bg-white border border-surface-200 rounded-xl p-6 flex items-start gap-6"
                            >
                              <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600">
                                <span className="text-2xl font-bold">{i + 1}</span>
                              </div>
                              <div>
                                <h3 className="heading-md mb-2">
                                  Step {i + 1}: {step}
                                </h3>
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
              <Badge variant="success" className="mb-4">
                FAQ
              </Badge>
              <h2 id="faq-heading" className="text-3xl lg:text-4xl font-bold text-surface-950 mb-6">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-surface-600 max-w-2xl mx-auto">
                Quick answers to common questions about {guide.title.toLowerCase()}.
              </p>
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

      <section
        className="bg-gradient-to-r from-brand-600 via-brand-700 to-brand-800 py-20"
        aria-labelledby="cta-heading"
      >
        <div className="container text-center">
          <Badge variant="accent" className="mb-4 mx-auto">
            Need Help?
          </Badge>
          <h2 id="cta-heading" className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Still Have Questions About {guide.title}?
          </h2>
          <p className="text-lg text-brand-100 mb-10 max-w-2xl mx-auto">
            Contact us if you have a question about this published guide.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" variant="secondary">
                Get Expert Help
              </Button>
            </Link>
            <Link href="/guides">
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10"
              >
                Browse All Guides
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
