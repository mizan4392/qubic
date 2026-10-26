import { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Clock,
  FileText,
  CheckCircle,
  ChevronRight,
  ArrowRight,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

export const metadata: Metadata = {
  title: 'Travel Guides',
  description:
    'Expert travel guides and visa information for destinations worldwide. Comprehensive guides with requirements, steps, and FAQs.',
}

const guides = [
  {
    title: 'Schengen Visa Complete Guide',
    slug: 'schengen-visa-guide',
    country: 'Schengen Area',
    description: 'Comprehensive guide to Schengen visa requirements and application process.',
    content: {
      sections: ['Requirements', 'Application Process', 'Tips', 'Common Mistakes'],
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
      {
        question: 'Can I work on a Schengen visa?',
        answer: 'No, a separate work permit is required.',
      },
    ],
    order: 1,
    published: true,
  },
  {
    title: 'US Tourist Visa (B1/B2) Guide',
    slug: 'us-tourist-visa-guide',
    country: 'United States',
    description:
      'Complete guide to US B1/B2 tourist visa application process and interview preparation.',
    content: {
      sections: ['Eligibility', 'DS-160 Form', 'Interview Tips', 'Documents', 'After Approval'],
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
      {
        question: 'Can I extend my stay?',
        answer: 'Extensions possible but must be filed before current stay expires.',
      },
    ],
    order: 2,
    published: true,
  },
  {
    title: 'UK Standard Visitor Visa Guide',
    slug: 'uk-visitor-visa-guide',
    country: 'United Kingdom',
    description:
      'Complete guide to UK Standard Visitor visa for tourism, business, and family visits.',
    content: {
      sections: ['Eligibility', 'Documents', 'Application', 'Biometrics', 'Decision'],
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
      {
        question: 'Can I study on a visitor visa?',
        answer: 'Short courses up to 30 days allowed.',
      },
    ],
    order: 3,
    published: true,
  },
  {
    title: 'Australia Visitor Visa (Subclass 600) Guide',
    slug: 'australia-visitor-visa-guide',
    country: 'Australia',
    description:
      'Complete guide to Australian Visitor visa (subclass 600) for tourism and business.',
    content: {
      sections: ['Streams', 'Requirements', 'Application', 'Processing', 'Conditions'],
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
]

export default function GuidesPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="section bg-gradient-to-b from-brand-50 via-white to-surface-50"
        aria-labelledby="guides-hero-heading"
      >
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="primary" className="mb-4 inline-block">
              Expert Guides
            </Badge>
            <h1
              id="guides-hero-heading"
              className="display-xl font-bold text-surface-950 tracking-tight mb-6"
            >
              Expert Travel Guides
            </h1>
            <p className="display-sm text-surface-600 max-w-2xl mx-auto">
              Comprehensive visa guides and travel resources for destinations worldwide.
              Requirements, steps, tips, and FAQs all in one place.
            </p>
          </div>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="section bg-white" aria-labelledby="guides-heading">
        <div className="container">
          <div className="section-header">
            <Badge variant="primary" className="mb-4">
              All Guides
            </Badge>
            <h2 id="guides-heading" className="section-title">
              Browse Travel Guides
            </h2>
            <p className="section-subtitle">
              Detailed guides with requirements, application steps, and expert tips.
            </p>
          </div>

          <div className="grid-auto-fit-md">
            {guides.map((guide, index) => (
              <Card key={guide.slug} variant="hover" className="p-6 lg:p-8 h-full flex flex-col">
                <div
                  className="flex items-start gap-4 mb-6 animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600 text-3xl">
                    {/* {guide.icon} */} Icone
                  </div>
                  <div>
                    <h3 className="heading-md mb-2">{guide.title}</h3>
                    <div className="flex items-center gap-3 text-sm text-surface-500">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" aria-hidden="true" />
                        {guide.country}
                      </span>
                      <span className="flex items-center gap-1">
                        <FileText className="w-4 h-4" aria-hidden="true" />
                        {guide.content.sections.length} sections
                      </span>
                    </div>
                  </div>
                </div>
                <p className="body text-surface-600 mb-6 flex-1">{guide.description}</p>

                <div className="border-t border-surface-200 pt-4">
                  <h4 className="heading-sm font-semibold mb-4">What You&rsquo;ll Learn</h4>
                  <ul className="space-y-2">
                    {guide.content.sections.map((section) => (
                      <li
                        key={section}
                        className="flex items-center gap-2 body-sm text-surface-600"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-brand-500"
                          aria-hidden="true"
                        />
                        {section}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-6 border-t border-surface-200 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-surface-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" aria-hidden="true" />
                      <span>Read time: ~10 min</span>
                    </span>
                  </div>
                  <Link href={`/guides/${guide.slug}`} className="link font-semibold text-sm">
                    Read Guide{' '}
                    <ChevronRight className="w-4 h-4 inline-block ml-1" aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="section bg-surface-50" aria-labelledby="topics-heading">
        <div className="container">
          <div className="section-header">
            <Badge variant="success" className="mb-4">
              Popular Topics
            </Badge>
            <h2 id="topics-heading" className="section-title">
              Popular Visa Topics
            </h2>
            <p className="section-subtitle">Quick access to our most requested visa information.</p>
          </div>

          <div className="grid-auto-fit-md">
            {[
              {
                title: 'Schengen Visa',
                count: '27 Countries',
                icon: '🇪🇺',
                href: '/guides/schengen-visa-guide',
              },
              {
                title: 'US Tourist Visa',
                count: 'B1/B2 Visa',
                icon: '🇺🇸',
                href: '/guides/us-tourist-visa-guide',
              },
              {
                title: 'UK Visitor Visa',
                count: 'Standard Visitor',
                icon: '🇬🇧',
                href: '/guides/uk-visitor-visa-guide',
              },
              {
                title: 'Australia Visa',
                count: 'Subclass 600',
                icon: '🇦🇺',
                href: '/guides/australia-visitor-visa-guide',
              },
              {
                title: 'Canada Visitor Visa',
                count: 'TRV',
                icon: '🇨🇦',
                href: '/guides/canada-visitor-visa-guide',
              },
              {
                title: 'Japan Tourist Visa',
                count: 'Short-term Stay',
                icon: '🇯🇵',
                href: '/guides/japan-tourist-visa-guide',
              },
            ].map((topic, i) => (
              <Card key={i} variant="hover" className="p-6 lg:p-8 text-center h-full">
                <span className="text-4xl mb-4" aria-hidden="true">
                  {topic.icon}
                </span>
                <h3 className="heading-md mb-2">{topic.title}</h3>
                <p className="body-sm text-surface-500 mb-4">{topic.count}</p>
                <Link
                  href={topic.href}
                  className="link font-semibold inline-flex items-center gap-1"
                >
                  Read Guide <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="section bg-white" aria-labelledby="resources-heading">
        <div className="container">
          <div className="section-header">
            <Badge variant="success" className="mb-4">
              Resources
            </Badge>
            <h2 id="resources-heading" className="section-title">
              Travel Resources
            </h2>
            <p className="section-subtitle">
              Additional tools and information to help plan your trip.
            </p>
          </div>

          <div className="grid-auto-fit-md">
            {[
              {
                title: 'Visa Checker Tool',
                description: 'Check visa requirements for your nationality and destination.',
                icon: '🔍',
                href: '/visa-checker',
              },
              {
                title: 'Document Checklist Generator',
                description: 'Generate personalized document checklists for your visa application.',
                icon: '📋',
                href: '/checklist-generator',
              },
              {
                title: 'Processing Time Estimates',
                description: 'Current processing times for major visa types worldwide.',
                icon: '⏱️',
                href: '/processing-times',
              },
              {
                title: 'Travel Insurance Comparison',
                description: 'Compare travel insurance plans for your trip.',
                icon: '🛡️',
                href: '/insurance-comparison',
              },
            ].map((resource) => (
              <Card key={resource.title} variant="hover" className="p-6 lg:p-8 h-full">
                <div className="text-4xl mb-4" aria-hidden="true">
                  {resource.icon}
                </div>
                <h3 className="heading-md mb-2">{resource.title}</h3>
                <p className="body text-surface-600 mb-4">{resource.description}</p>
                <Link
                  href={resource.href}
                  className="link font-semibold inline-flex items-center gap-1"
                >
                  Explore <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="section bg-gradient-to-r from-brand-600 via-brand-700 to-brand-800"
        aria-labelledby="cta-heading"
      >
        <div className="container text-center">
          <Badge variant="accent" className="mb-4 mx-auto">
            Need Help?
          </Badge>
          <h2 id="cta-heading" className="display-md font-bold text-white mb-6">
            Can&rsquo;t Find What You&rsquo;re Looking For?
          </h2>
          <p className="display-sm text-brand-100 mb-10 max-w-2xl mx-auto">
            Our visa experts are here to help. Book a free consultation for personalized guidance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" variant="secondary" rightIcon={<ArrowRight className="w-5 h-5" />}>
                Get Expert Help
              </Button>
            </Link>
            <Link href="/services">
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10"
              >
                View Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
