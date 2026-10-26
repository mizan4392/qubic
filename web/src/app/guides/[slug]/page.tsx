import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar, MapPin, Clock, FileText, CheckCircle, XCircle, Star, ArrowRight, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

interface GuidePageProps {
  params: Promise<{ slug: string }>
}

const guideData: Record<string, {
  title: string
  slug: string
  country: string
  description: string
  content: {
    sections: string[]
  }
  requirements: string[]
  steps: string[]
  faqs: Array<{ question: string; answer: string }>
  order: number
  published: boolean
}> = {
  'schengen-visa-guide': {
    title: 'Schengen Visa Complete Guide',
    slug: 'schengen-visa-guide',
    country: 'Schengen Area',
    description: 'Comprehensive guide to Schengen visa requirements and application process.',
    content: {
      sections: ['Requirements', 'Application Process', 'Tips', 'Common Mistakes']
    },
    requirements: [
      'Valid passport (3+ months beyond stay)',
      'Travel insurance (€30,000 minimum)',
      'Flight itinerary',
      'Accommodation proof',
      'Financial means proof',
    ],
    steps: [
      'Determine which embassy to apply to',
      'Gather all required documents',
      'Book appointment',
      'Attend appointment with documents',
      'Wait for processing',
    ],
    faqs: [
      { question: 'How long can I stay?', answer: 'Up to 90 days in any 180-day period.' },
      { question: 'Can I work on a Schengen visa?', answer: 'No, a separate work permit is required.' },
    ],
    order: 1,
    published: true,
  },
  'us-tourist-visa-guide': {
    title: 'US Tourist Visa (B1/B2) Guide',
    slug: 'us-tourist-visa-guide',
    country: 'United States',
    description: 'Complete guide to US B1/B2 tourist visa application process and interview preparation.',
    content: {
      sections: ['Eligibility', 'DS-160 Form', 'Interview Tips', 'Documents', 'After Approval']
    },
    requirements: [
      'Valid passport',
      'DS-160 confirmation page',
      'Visa fee receipt',
      'Photo per US specifications',
      'Proof of ties to home country',
      'Financial evidence',
    ],
    steps: [
      'Complete DS-160 online',
      'Pay visa fee',
      'Schedule interview',
      'Prepare documents',
      'Attend interview',
    ],
    faqs: [
      { question: 'How long is the visa valid?', answer: 'Up to 10 years for multiple entries.' },
      { question: 'Can I extend my stay?', answer: 'Extensions possible but must be filed before current stay expires.' },
    ],
    order: 2,
    published: true,
  },
  'uk-visitor-visa-guide': {
    title: 'UK Standard Visitor Visa Guide',
    slug: 'uk-visitor-visa-guide',
    country: 'United Kingdom',
    description: 'Complete guide to UK Standard Visitor visa for tourism, business, and family visits.',
    content: {
      sections: ['Eligibility', 'Documents', 'Application', 'Biometrics', 'Decision']
    },
    requirements: [
      'Valid passport',
      'Online application form',
      'Visa fee payment',
      'TB test certificate (if required)',
      'Accommodation details',
      'Financial evidence',
    ],
    steps: [
      'Check if you need a visa',
      'Apply online',
      'Book biometrics appointment',
      'Submit documents',
      'Wait for decision',
    ],
    faqs: [
      { question: 'How long can I stay?', answer: 'Up to 6 months per visit.' },
      { question: 'Can I study on a visitor visa?', answer: 'Short courses up to 30 days allowed.' },
    ],
    order: 3,
    published: true,
  },
  'australia-visitor-visa-guide': {
    title: 'Australia Visitor Visa (Subclass 600) Guide',
    slug: 'australia-visitor-visa-guide',
    country: 'Australia',
    description: 'Complete guide to Australian Visitor visa (subclass 600) for tourism and business.',
    content: {
      sections: ['Streams', 'Requirements', 'Application', 'Processing', 'Conditions']
    },
    requirements: [
      'Valid passport',
      'Online application (ImmiAccount)',
      'Visa fee payment',
      'Health insurance',
      'Character requirements',
      'Financial capacity',
    ],
    steps: [
      'Create ImmiAccount',
      'Complete application',
      'Upload documents',
      'Pay fee',
      'Wait for processing',
    ],
    faqs: [
      { question: 'How long can I stay?', answer: 'Up to 3, 6, or 12 months depending on stream.' },
      { question: 'Can I work?', answer: 'No, visitor visa does not permit work.' },
    ],
    order: 4,
    published: true,
  },
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const guide = guideData[slug]
  
  if (!guide) {
    return { title: 'Guide Not Found' }
  }

  return {
    title: guide.title,
    description: guide.description,
    openGraph: {
      title: guide.title,
      description: guide.description,
      type: 'article',
    },
  }
}

export default async function GuideDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const guide = guideData[slug]

  if (!guide) {
    notFound()
  }

  const renderRequirements = () => (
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
  )

  const renderApplicationProcess = () => (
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
  )

  const renderTips = () => (
    <div className="space-y-4">
      <p className="text-surface-600 mb-6">Expert tips to increase your chances of approval:</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {[
          'Apply early - at least 3 months before travel',
          'Double-check all document translations',
          'Ensure passport has 2+ blank pages',
          'Provide clear, color photocopies of all documents',
          'Write a clear cover letter explaining your trip purpose',
          'Keep copies of everything you submit',
          'Track your application online when possible',
          'Be honest and consistent in all answers',
        ].map((tip, i) => (
          <div key={i} className="bg-white border border-surface-200 rounded-xl p-4">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              </div>
              <p className="text-surface-700 pt-0.5">{tip}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderCommonMistakes = () => (
    <div className="space-y-4">
      <p className="text-surface-600 mb-6">Avoid these common pitfalls that lead to visa rejection:</p>
      <div className="space-y-3">
        {[
          'Submitting expired or damaged passport',
          'Incomplete application form',
          'Insufficient financial proof',
          'Missing travel insurance',
          'Inconsistent information across documents',
          'Applying too late (less than 3 weeks before travel)',
          'Providing false or misleading information',
          'Not showing strong ties to home country',
        ].map((mistake, i) => (
          <div key={i} className="bg-white border border-red-100 rounded-xl p-4">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center text-red-600">
                <XCircle className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-surface-700 pt-0.5">{mistake}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderSectionContent = (section: string) => {
    switch (section) {
      case 'Requirements':
        return renderRequirements()
      case 'Application Process':
        return renderApplicationProcess()
      case 'Tips':
        return renderTips()
      case 'Common Mistakes':
        return renderCommonMistakes()
      default:
        return null
    }
  }

  return (
    <div>
      {/* Hero */}
      <section className="section bg-gradient-to-b from-brand-50 via-white to-surface-50" aria-labelledby="guide-title">
        <div className="container">
          <Link
            href="/guides"
            className="inline-flex items-center gap-2 text-surface-600 hover:text-brand-600 transition-colors duration-fast mb-8"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="text-sm font-medium">Back to Guides</span>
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
                <span className="flex items-center gap-1">
                  <span className="text-lg font-bold">{guide.order}</span>
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>{guide.country}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="toc-heading">
        <div className="container">
          <div className="grid lg:grid-cols-4 gap-8 lg:gap-12">
            <aside className="lg:col-span-1">
              <div className="bg-white border border-surface-200 rounded-xl p-6 sticky top-24">
                <h3 className="heading-md mb-4">Table of Contents</h3>
                <nav aria-label="Guide sections">
                  <ul className="space-y-2">
                    {guide.content.sections.map((section, i) => (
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
              {guide.content.sections.map((section, sectionIndex) => (
                <section key={section} id={section.toLowerCase().replace(/\s+/g, '-')} aria-labelledby={`${section.toLowerCase().replace(/\s+/g, '-')}-heading`}>
                  <h2 id={`${section.toLowerCase().replace(/\s+/g, '-')}-heading`} className="heading-lg mb-6 pb-3 border-b border-surface-200">
                    {sectionIndex + 1}. {section}
                  </h2>
                  {renderSectionContent(section)}
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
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

      {/* CTA Section */}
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
              <Button size="lg" variant="secondary" rightIcon={<ArrowRight className="w-5 h-5" />}>
                Get Expert Help
              </Button>
            </Link>
            <Link href="/guides">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                Browse All Guides
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
