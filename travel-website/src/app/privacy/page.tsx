import { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowLeft,
  Shield,
  FileText,
  Mail,
  Lock,
  Eye,
  Cookie,
  Database,
  Globe,
  UserCheck,
  ArrowRight,
} from 'lucide-react'
import { brandConfig } from '@/lib/brand'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '../../components/ui/Badge'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Learn how Qubic International Travel collects, uses, and protects your personal information.',
}

const sections = [
  {
    id: 'introduction',
    title: 'Introduction',
    content: `Welcome to Qubic International Travel's Privacy Policy. We are committed to protecting your personal information and being transparent about how we collect, use, and share your data. This policy explains our practices regarding the personal information we collect when you use our website, services, and related offerings.

By using our services, you agree to the collection and use of information in accordance with this policy. If you do not agree with this policy, please do not use our services.`,
  },
  {
    id: 'information-we-collect',
    title: 'Information We Collect',
    content: `We collect several types of information to provide and improve our services:

**Personal Information:** Name, email address, phone number, mailing address, date of birth, passport details, nationality, and travel preferences.

**Travel Information:** Destination preferences, travel dates, visa requirements, itinerary details, and booking history.

**Technical Information:** IP address, browser type, device information, operating system, referral URLs, and usage analytics.

**Communication Records:** Correspondence with our team, support tickets, consultation notes, and feedback.

**Payment Information:** Billing details processed securely through our payment partners (we do not store full credit card numbers).`,
  },
  {
    id: 'how-we-use',
    title: 'How We Use Your Information',
    content: `We use your information for the following purposes:

**Service Delivery:** Processing visa applications, creating travel itineraries, booking accommodations and transportation, and providing travel guidance.

**Communication:** Responding to inquiries, sending service updates, appointment reminders, travel advisories, and promotional materials (with your consent).

**Improvement:** Analyzing usage patterns, improving our platform, developing new features, and personalizing your experience.

**Legal Compliance:** Complying with immigration laws, regulatory requirements, and legal obligations.

**Security:** Preventing fraud, protecting against unauthorized access, and ensuring platform integrity.

**Marketing:** Sending relevant offers and travel inspiration (only with your explicit consent, which you can withdraw at any time).`,
  },
  {
    id: 'sharing-disclosure',
    title: 'Sharing and Disclosure',
    content: `We do not sell your personal information. We may share your information in the following circumstances:

**Service Providers:** Trusted third parties who perform services on our behalf (payment processors, CRM providers, email services, analytics).

**Government Authorities:** Immigration authorities, embassies, and consulates as required for visa processing.

**Legal Requirements:** When required by law, court order, or to protect our rights and safety.

**Business Transfers:** In connection with a merger, acquisition, or sale of assets (with notice).

**Affiliates:** Within our corporate family for consistent service delivery.

We ensure all third parties maintain appropriate security measures and only process data per our instructions.`,
  },
  {
    id: 'data-retention',
    title: 'Data Retention',
    content: `We retain your personal information only as long as necessary:

**Active Accounts:** Duration of your relationship with us plus 7 years for legal compliance.

**Visa Applications:** 7 years after completion for immigration compliance.

**Marketing Data:** Until you unsubscribe or 2 years of inactivity.

**Analytics Data:** Aggregated and anonymized after 26 months.

**Legal Holds:** Extended retention when required by legal proceedings.

You can request deletion of your data at any time, subject to legal retention requirements.`,
  },
  {
    id: 'your-rights',
    title: 'Your Rights',
    content: `Depending on your jurisdiction, you may have the following rights:

**Access:** Request a copy of your personal data.

**Rectification:** Correct inaccurate or incomplete data.

**Erasure:** Request deletion of your data (subject to legal obligations).

**Restriction:** Limit processing of your data.

**Portability:** Receive your data in a portable format.

**Objection:** Object to processing for marketing or legitimate interests.

**Withdraw Consent:** Withdraw marketing consent at any time.

**Complaint:** Lodge a complaint with a supervisory authority.

To exercise these rights, contact us at ${brandConfig.contact.email}. We'll respond within 30 days.`,
  },
  {
    id: 'security',
    title: 'Security Measures',
    content: `We implement appropriate technical and organizational measures:

**Encryption:** TLS 1.3 for data in transit, AES-256 for data at rest.

**Access Controls:** Role-based access, multi-factor authentication, principle of least privilege.

**Monitoring:** Continuous security monitoring, intrusion detection, and regular audits.

**Training:** Regular security awareness training for all staff.

**Incident Response:** Documented incident response plan with 72-hour breach notification.

**Certifications:** We maintain compliance with GDPR, CCPA, and industry standards.`,
  },
  {
    id: 'international-transfers',
    title: 'International Data Transfers',
    content: `As a global travel company, we transfer data internationally:

**Adequacy Decisions:** Transfers to countries with EU adequacy decisions.

**Standard Contractual Clauses:** For transfers to other jurisdictions.

**Binding Corporate Rules:** For intra-group transfers.

**Derogations:** Explicit consent or contract necessity where applicable.

We ensure appropriate safeguards for all international transfers.`,
  },
  {
    id: 'children',
    title: "Children's Privacy",
    content: `Our services are not directed to children under 16. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately for deletion.`,
  },
  {
    id: 'cookies',
    title: 'Cookies and Tracking',
    content: `We use cookies and similar technologies:

**Essential:** Required for site functionality and security.

**Analytics:** Understanding usage patterns and improving experience.

**Preferences:** Remembering your preferences and settings.

**Marketing:** Delivering relevant ads and measuring effectiveness (with consent).

See our Cookie Policy for details and how to manage preferences.`,
  },
  {
    id: 'changes',
    title: 'Changes to This Policy',
    content: `We may update this policy periodically. Material changes will be communicated via email or prominent notice on our site. Continued use after changes constitutes acceptance. Last updated: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}.`,
  },
  {
    id: 'contact',
    title: 'Contact Us',
    content: `For privacy-related questions or to exercise your rights:

**Email:** ${brandConfig.contact.email}

**Mail:** ${brandConfig.contact.address}

**Phone:** ${brandConfig.contact.phone}

**Data Protection Officer:** dpo@qubictravel.com

We aim to respond to all inquiries within 30 days.`,
  },
]

export default function PrivacyPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="section bg-gradient-to-b from-brand-50 via-white to-surface-50"
        aria-labelledby="privacy-hero-heading"
      >
        <div className="container">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-surface-600 hover:text-brand-600 transition-colors duration-fast mb-8"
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
            <span className="text-sm font-medium">Back to Home</span>
          </Link>

          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="primary" className="mb-4 inline-block">
              Legal
            </Badge>
            <h1
              id="privacy-hero-heading"
              className="display-xl font-bold text-surface-950 tracking-tight mb-6"
            >
              Privacy Policy
            </h1>
            <p className="display-sm text-surface-600 max-w-2xl mx-auto">
              Learn how we collect, use, and protect your personal information.
            </p>

            <p className="body-sm text-surface-500 mt-4">
              Last updated:{' '}
              {new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
        </div>
      </section>

      {/* Table of Contents */}
      <section className="section bg-white" aria-labelledby="toc-heading">
        <div className="container">
          <aside className="sticky top-24">
            <Card variant="padded" className="hidden lg:block">
              <h3 className="heading-md mb-4">Table of Contents</h3>
              <nav aria-label="Policy sections">
                <ul className="space-y-2">
                  {sections.map((section, i) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="block py-2 px-3 rounded-lg text-sm text-surface-600 hover:bg-brand-50 hover:text-brand-600 transition-colors duration-fast font-medium"
                      >
                        {i + 1}. {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </Card>
          </aside>
        </div>
        <div className="lg:ml-80 space-y-16 max-w-4xl">
          {sections.map((section, index) => (
            <article
              key={section.id}
              id={section.id}
              className="space-y-6 animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <header className="pb-4 border-b border-surface-200">
                <h2 id={`${section.id}-heading`} className="heading-lg mb-2">
                  {index + 1}. {section.title}
                </h2>
              </header>

              <div className="prose prose-surface max-w-none">
                <div className="space-y-4">
                  {section.content
                    .split(/\n\n+/)
                    .filter((paragraph) => paragraph.trim())
                    .map((paragraph, pIndex) => {
                      const lines = paragraph.split('\n').filter((line) => line.trim())

                      const isList = lines.every((line) => /^[•-]\s*/.test(line.trim()))

                      if (isList) {
                        return (
                          <ul key={pIndex} className="list-disc ml-6 space-y-2">
                            {lines.map((line, lIndex) => (
                              <li key={lIndex} className="body text-surface-600 leading-relaxed">
                                {line.trim().replace(/^[•-]\s*/, '')}
                              </li>
                            ))}
                          </ul>
                        )
                      }

                      return (
                        <div key={pIndex} className="space-y-2">
                          {lines.map((line, lIndex) => {
                            const trimmedLine = line.trim()
                            const isBoldHeading = /^\*\*.+\*\*$/.test(trimmedLine)

                            if (isBoldHeading) {
                              return (
                                <strong key={lIndex} className="block text-surface-900">
                                  {trimmedLine.replace(/^\*\*|\*\*$/g, '')}
                                </strong>
                              )
                            }

                            return (
                              <p key={lIndex} className="body text-surface-600 leading-relaxed">
                                {trimmedLine}
                              </p>
                            )
                          })}
                        </div>
                      )
                    })}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="section bg-gradient-to-r from-brand-600 via-brand-700 to-brand-800"
        aria-labelledby="cta-heading"
      >
        <div className="container text-center">
          <Badge variant="accent" className="mb-4 mx-auto">
            Questions?
          </Badge>
          <h2 id="cta-heading" className="display-md font-bold text-white mb-6">
            Have Questions About Your Privacy?
          </h2>
          <p className="display-sm text-brand-100 mb-10 max-w-2xl mx-auto">
            Our Data Protection Officer is here to help. Contact us with any privacy concerns.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="mailto:dpo@qubictravel.com">
              <Button size="lg" variant="secondary" rightIcon={<ArrowRight className="w-5 h-5" />}>
                Contact DPO
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10"
              >
                General Contact
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
