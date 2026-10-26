import { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Shield,
  Globe,
  Clock,
  MapPin,
  Calendar,
  FileText,
  CheckCircle,
  XCircle,
  Star,
  ArrowRight as ArrowRightIcon,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

export const metadata: Metadata = {
  title: 'Our Services',
  description:
    'Explore our premium travel services including visa assistance, curated destinations, and expert travel guides.',
}

const services = [
  {
    title: 'Tourist Visa Assistance',
    slug: 'tourist-visa-assistance',
    description:
      'Complete support for tourist visa applications including document preparation, appointment scheduling, and submission guidance.',
    longDescription:
      'Our tourist visa service provides end-to-end support for your travel visa needs. We handle document preparation, review, and submission guidance for over 150 countries. Our team ensures your application is complete and accurate, maximizing your chances of approval.',
    icon: Shield,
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
  {
    title: 'Business Visa Services',
    slug: 'business-visa-services',
    description:
      'Specialized business visa processing for corporate travelers, including invitation letters and expedited options.',
    longDescription:
      'Our business visa service caters to corporate travelers and companies sending employees abroad. We handle complex documentation, coordinate with host companies, and provide priority processing for urgent business trips.',
    icon: Globe,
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
  },
  {
    title: 'Student Visa Guidance',
    slug: 'student-visa-guidance',
    description:
      'Comprehensive student visa support for study abroad programs, including university admission coordination.',
    longDescription:
      'Our student visa service helps international students navigate the complex visa process for studying abroad. We work closely with universities and immigration authorities to ensure smooth processing.',
    icon: Calendar,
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
  },
  {
    title: 'Work Permit Processing',
    slug: 'work-permit-processing',
    description:
      'End-to-end work permit and employment visa services for professionals relocating internationally.',
    longDescription:
      'Our work permit service handles the complete relocation process for professionals and their families. We manage employer sponsorship, labor market tests, and immigration compliance.',
    icon: FileText,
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
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="section bg-gradient-to-b from-brand-50 via-white to-surface-50"
        aria-labelledby="services-hero-heading"
      >
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="primary" className="mb-4 inline-block">
              Our Services
            </Badge>
            <h1
              id="services-hero-heading"
              className="display-xl font-bold text-surface-950 tracking-tight mb-6"
            >
              Travel Services <span className="text-gradient-brand">Tailored for You</span>
            </h1>
            <p className="display-sm text-surface-600 max-w-2xl mx-auto">
              From visa assistance to curated itineraries, we cover every aspect of your journey
              with expertise and personal attention.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section bg-white" aria-labelledby="services-heading">
        <div className="container">
          <div className="section-header">
            <Badge variant="primary" className="mb-4">
              All Services
            </Badge>
            <h2 id="services-heading" className="section-title">
              Explore Our Travel Services
            </h2>
            <p className="section-subtitle">
              Each service is designed with expertise and backed by our 98% approval rate.
            </p>
          </div>

          <div className="grid-auto-fit-md">
            {services.map((service, index) => (
              <Card key={service.slug} variant="hover" className="p-6 lg:p-8 h-full flex flex-col">
                <div
                  className="flex items-center gap-3 mb-6 animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-14 h-14 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600">
                    <service.icon className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="heading-md mb-1">{service.title}</h3>
                    <Badge variant={service.featured ? 'primary' : 'published'}>
                      {service.featured ? 'Most Popular' : 'Available'}
                    </Badge>
                  </div>
                </div>
                <p className="body text-surface-600 mb-6 flex-1">{service.description}</p>

                <div className="space-y-3 mb-6 border-t border-surface-200 pt-6">
                  <h4 className="heading-sm font-semibold">Key Features</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 body-sm text-surface-600">
                        <CheckCircle
                          className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between">
                  <Link href={`/services/${service.slug}`} className="link font-semibold">
                    View Details{' '}
                    <ArrowRightIcon className="w-4 h-4 inline-block ml-1" aria-hidden="true" />
                  </Link>
                  <div className="flex items-center gap-2 text-sm text-surface-500">
                    <span className="font-semibold text-brand-600">{service.price}</span>
                    <span className="text-surface-400">|</span>
                    <span>{service.processingTime}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section bg-surface-50" aria-labelledby="process-heading">
        <div className="container">
          <div className="section-header">
            <Badge variant="accent" className="mb-4">
              How It Works
            </Badge>
            <h2 id="process-heading" className="section-title">
              Simple Process, Expert Results
            </h2>
            <p className="section-subtitle">
              We handle the complexity so you can focus on your journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                number: '01',
                title: 'Free Consultation',
                description:
                  'We assess your needs and recommend the best service for your travel goals.',
              },
              {
                number: '02',
                title: 'Document Preparation',
                description:
                  'We guide you through every document requirement and review everything for accuracy.',
              },
              {
                number: '03',
                title: 'Application Submission',
                description: 'We handle submission, tracking, and communication with authorities.',
              },
              {
                number: '04',
                title: 'Approval & Beyond',
                description:
                  'We support you post-approval with travel tips and ongoing assistance.',
              },
            ].map((step, index) => (
              <Card key={step.number} variant="padded" className="h-full relative overflow-hidden">
                <div className="absolute top-4 right-4 text-brand-100/50 text-7xl font-bold font-display">
                  {step.number}
                </div>
                <div className="w-12 h-12 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600 mb-6">
                  <Star className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="heading-md mb-3">{step.title}</h3>
                <p className="body text-surface-600">{step.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section bg-white" aria-labelledby="faq-heading">
        <div className="container">
          <div className="section-header">
            <Badge variant="success" className="mb-4">
              Common Questions
            </Badge>
            <h2 id="faq-heading" className="section-title">
              Frequently Asked Questions
            </h2>
            <p className="section-subtitle">
              Quick answers to common questions about our services.
            </p>
          </div>

          <div className="grid-auto-fit-md max-w-4xl mx-auto">
            {[
              {
                q: 'What is your visa approval rate?',
                a: 'We maintain a 98% approval rate across all visa types. Our expert review process ensures applications are complete and accurate before submission.',
              },
              {
                q: 'How long does visa processing take?',
                a: 'Processing times vary by country and visa type. Tourist visas typically take 5-15 business days, while work permits can take 2-6 months. We offer expedited options where available.',
              },
              {
                q: 'Can you guarantee visa approval?',
                a: 'No agency can guarantee visa approval as decisions rest with immigration authorities. However, our expert review maximizes your chances by ensuring complete, accurate applications.',
              },
              {
                q: 'Do you offer expedited processing?',
                a: 'Yes, expedited processing is available for certain visa types and destinations. Additional fees apply and not all countries offer this option.',
              },
              {
                q: 'What if my visa is denied?',
                a: 'If your visa is denied, we review the rejection reasons and advise on reapplication or appeal options where available. Some countries allow appeals, while others require a new application.',
              },
              {
                q: 'How do I get started?',
                a: "Simply book a free consultation through our contact form. We'll assess your needs and provide a personalized roadmap for your travel plans.",
              },
            ].map((faq, index) => (
              <Card key={index} variant="padded" className="group">
                <div className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-fast">
                    <span className="text-xl font-bold">{index + 1}</span>
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="heading-sm mb-2">{faq.q}</h3>
                  <p className="body text-surface-600">{faq.a}</p>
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
            Ready to Start?
          </Badge>
          <h2 id="cta-heading" className="display-md font-bold text-white mb-6">
            Let&rsquo;s Plan Your Perfect Trip
          </h2>
          <p className="display-sm text-brand-100 mb-10 max-w-2xl mx-auto">
            Join thousands of satisfied travelers. Get expert guidance and personalized service for
            your next adventure.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button
                size="lg"
                variant="secondary"
                rightIcon={<ArrowRightIcon className="w-5 h-5" />}
              >
                Get Started Free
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
