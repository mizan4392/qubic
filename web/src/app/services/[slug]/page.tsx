import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  Shield,
  Globe,
  Clock,
  MapPin,
  Calendar,
  FileText,
  CheckCircle,
  XCircle,
  Star,
  ArrowRight,
  ChevronRight,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

interface ServicePageProps {
  params: Promise<{ slug: string }>
}

const serviceData: Record<
  string,
  {
    title: string
    slug: string
    description: string
    longDescription: string
    icon: React.ComponentType<{ className?: string }> | any
    features: string[]
    requirements: string[]
    processingTime: string
    price: string
    featured: boolean
  }
> = {
  'tourist-visa-assistance': {
    title: 'Tourist Visa Assistance',
    slug: 'tourist-visa-assistance',
    description:
      'Complete support for tourist visa applications including document preparation, appointment scheduling, and submission guidance.',
    longDescription:
      'Our tourist visa service provides end-to-end support for your travel visa needs. We handle document preparation, review, and submission guidance for over 150 countries. Our team ensures your application is complete and accurate, maximizing your chances of approval.',
    icon: '🛡️',
    features: [
      'Document checklist and preparation',
      'Application form review and guidance',
      'Appointment scheduling assistance',
      'Submission tracking and updates',
      'Expedited processing options',
      'Post-approval support',
    ],
    requirements: [
      'Valid passport (6+ months validity)',
      'Passport photos (specifications vary by country)',
      'Proof of accommodation',
      'Flight itinerary or reservation',
      'Proof of financial means',
      'Travel insurance (where required)',
    ],
    processingTime: '5-15 business days (standard), 2-3 days (express)',
    price: 'From $50',
    featured: true,
  },
  'business-visa-services': {
    title: 'Business Visa Services',
    slug: 'business-visa-services',
    description:
      'Specialized business visa processing for corporate travelers, including invitation letters and expedited options.',
    longDescription:
      'Our business visa service caters to corporate travelers and companies sending employees abroad. We handle complex documentation, coordinate with host companies, and provide priority processing for urgent business trips.',
    icon: '💼',
    features: [
      'Invitation letter coordination',
      'Corporate document preparation',
      'Multi-entry visa options',
      'Priority/emergency processing',
      'Corporate account management',
      'Compliance tracking',
    ],
    requirements: [
      'Valid passport (6+ months validity)',
      'Business invitation letter',
      'Company registration documents',
      'Proof of business activities',
      'Travel itinerary',
      'Company guarantee letter',
    ],
    processingTime: '3-10 business days (standard), 1-2 days (express)',
    price: 'From $75',
    featured: false,
  },
  'student-visa-guidance': {
    title: 'Student Visa Guidance',
    slug: 'student-visa-guidance',
    description:
      'Comprehensive student visa support for study abroad programs, including university admission coordination.',
    longDescription:
      'Our student visa service helps international students navigate the complex visa process for studying abroad. We work closely with universities and immigration authorities to ensure smooth processing.',
    icon: '🎓',
    features: [
      'University admission coordination',
      'Visa application guidance',
      'Financial documentation help',
      'Interview preparation',
      'Dependent visa support',
      'Post-arrival assistance',
    ],
    requirements: [
      'Valid passport',
      'University acceptance letter',
      'Proof of tuition payment',
      'Financial support evidence',
      'Academic transcripts',
      'Language proficiency certificates',
    ],
    processingTime: '4-12 weeks (varies by country)',
    price: 'From $100',
    featured: false,
  },
  'work-permit-processing': {
    title: 'Work Permit Processing',
    slug: 'work-permit-processing',
    description:
      'End-to-end work permit and employment visa services for professionals relocating internationally.',
    longDescription:
      'Our work permit service handles the complete relocation process for professionals and their families. We manage employer sponsorship, labor market tests, and immigration compliance.',
    icon: '💼',
    features: [
      'Employer sponsorship coordination',
      'Labor market test management',
      'Family dependent visas',
      'Relocation support',
      'Compliance monitoring',
      'Renewal management',
    ],
    requirements: [
      'Valid passport',
      'Job offer/employment contract',
      'Employer sponsorship license',
      'Qualification certificates',
      'Professional references',
      'Medical examination results',
    ],
    processingTime: '2-6 months (varies by country)',
    price: 'From $200',
    featured: false,
  },
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = serviceData[slug]

  if (!service) {
    return { title: 'Service Not Found' }
  }

  return {
    title: service.title,
    description: service.description,
    openGraph: {
      title: service.title,
      description: service.description,
      type: 'article',
    },
  }
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params
  const service = serviceData[slug]

  if (!service) {
    notFound()
  }

  return (
    <>
      {/* Hero */}
      <section
        className="section bg-gradient-to-b from-brand-50 via-white to-surface-50"
        aria-labelledby="service-title"
      >
        <div className="container">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-surface-600 hover:text-brand-600 transition-colors duration-fast mb-8 inline-flex"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <span className="text-sm font-medium">Back to Services</span>
          </Link>

          <div className="max-w-4xl mx-auto">
            <Badge variant="primary" className="mb-4 inline-block">
              Visa Service
            </Badge>
            <h1
              id="service-title"
              className="display-xl font-bold text-surface-950 tracking-tight mb-4"
            >
              {service.title}
            </h1>
            <p className="display-sm text-surface-600 mb-8">{service.longDescription}</p>

            <div className="flex flex-wrap items-center gap-4">
              <Badge variant="published">Available Now</Badge>
              <div className="flex items-center gap-4 text-sm text-surface-500">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-500" aria-hidden="true" /> 98%
                  Approval Rate
                </span>
                <span className="flex items-center gap-1">{service.processingTime}</span>
                <span className="flex items-center gap-1 font-semibold text-brand-600">
                  {service.price}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Features */}
      <section className="section bg-white" aria-labelledby="overview-heading">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 id="overview-heading" className="heading-lg mb-4">
                  Service Overview
                </h2>
                <p className="body-lg text-surface-600 mb-6">{service.longDescription}</p>
              </div>

              <div>
                <h3 className="heading-lg mb-6">What&rsquo;s Included</h3>
                <div className="space-y-4">
                  {service.features.map((feature, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-4 p-4 rounded-xl bg-surface-50 hover:bg-surface-100 transition-colors duration-fast group"
                    >
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-brand-100 flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-fast">
                        <CheckCircle className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-surface-900 mb-1">{feature}</h4>
                        <p className="body-sm text-surface-500">Expertly handled by our team</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="heading-lg mb-6">Requirements</h3>
                <div className="space-y-3">
                  {service.requirements.map((req, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-surface-50">
                      <span className="w-8 h-8 rounded-lg bg-brand-100 flex items-center justify-center text-brand-600 font-semibold text-sm">
                        {i + 1}
                      </span>
                      <p className="body text-surface-700">{req}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <Card variant="padded" className="sticky top-24 space-y-6">
                <div className="space-y-4">
                  <div className="text-center">
                    <span className="text-4xl font-bold text-brand-600">{service.price}</span>
                    <p className="body-sm text-surface-500 mt-1">Starting from</p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-surface-200">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-surface-600">Processing Time</span>
                      <span className="font-semibold text-surface-900">
                        {service.processingTime}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-surface-600">Approval Rate</span>
                      <span className="font-semibold text-green-600">98%</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-surface-600">Support</span>
                      <span className="font-semibold text-brand-600">24/7 Available</span>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-surface-200">
                    <Link href="/contact">
                      <Button
                        size="lg"
                        className="w-full"
                        rightIcon={<ArrowRight className="w-5 h-5" />}
                      >
                        Get Started
                      </Button>
                    </Link>
                    <Link href="/contact">
                      <Button variant="outline" className="w-full">
                        Book Free Consultation
                      </Button>
                    </Link>
                  </div>

                  <div className="pt-4 border-t border-surface-200">
                    <h4 className="font-semibold mb-3">Need Help Deciding?</h4>
                    <Link href="/contact" className="link text-sm">
                      Book a free consultation{' '}
                      <ChevronRight className="w-4 h-4 inline-block ml-1" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Card>
            </aside>
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="section bg-surface-50" aria-labelledby="requirements-heading">
        <div className="container">
          <div className="section-header">
            <Badge variant="accent" className="mb-4">
              Requirements
            </Badge>
            <h2 id="requirements-heading" className="section-title">
              What You&rsquo;ll Need
            </h2>
            <p className="section-subtitle">
              We&rsquo;ll guide you through gathering every document needed for a successful
              application.
            </p>
          </div>

          <div className="grid-auto-fit-md">
            {service.requirements.map((req, i) => (
              <Card key={i} variant="padded" className="group">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-fast">
                    <span className="text-xl font-bold">{i + 1}</span>
                  </div>
                  <div>
                    <h4 className="heading-sm mb-1">{req}</h4>
                    <p className="body-sm text-surface-500">We&rsquo;ll help you prepare this</p>
                  </div>
                </div>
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
            Ready to Apply?
          </Badge>
          <h2 className="display-md font-bold text-white mb-6">
            Start Your {service.title} Application
          </h2>
          <p className="display-sm text-brand-100 mb-10 max-w-2xl mx-auto">
            Our experts are ready to guide you through every step. Book a free consultation today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" variant="secondary" rightIcon={<ArrowRight className="w-5 h-5" />}>
                Start Application
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10"
              >
                Book Free Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
