import { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowLeft,
  Cookie,
  Shield,
  Eye,
  CheckCircle,
  XCircle,
  Settings,
  Database,
  Globe,
  Clock,
  ArrowRight,
} from 'lucide-react'
import { brandConfig } from '@/lib/brand'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description:
    'Learn how Qubic International Travel uses cookies and similar technologies on our website.',
}

const cookieCategories = [
  {
    id: 'essential',
    name: 'Essential Cookies',
    description: 'Required for the website to function properly. These cannot be disabled.',
    icon: Shield,
    cookies: [
      { name: 'session_id', purpose: 'Maintains user session during visit', expiry: 'Session' },
      {
        name: 'csrf_token',
        purpose: 'Prevents cross-site request forgery attacks',
        expiry: 'Session',
      },
      { name: 'auth_token', purpose: 'Maintains authenticated admin session', expiry: '7 days' },
      { name: 'cookie_consent', purpose: 'Stores cookie preference choices', expiry: '1 year' },
    ],
  },
  {
    id: 'analytics',
    name: 'Analytics Cookies',
    description: 'Help us understand how visitors interact with our website to improve experience.',
    icon: Globe,
    cookies: [
      { name: '_ga', purpose: 'Google Analytics - distinguishes users', expiry: '2 years' },
      { name: '_gid', purpose: 'Google Analytics - distinguishes users', expiry: '24 hours' },
      { name: '_gat', purpose: 'Google Analytics - throttles request rate', expiry: '1 minute' },
      { name: '_ga_*', purpose: 'Google Analytics 4 - persists session state', expiry: '2 years' },
    ],
  },
  {
    id: 'preferences',
    name: 'Preference Cookies',
    description: 'Remember your preferences and settings for a personalized experience.',
    icon: Settings,
    cookies: [
      { name: 'theme', purpose: 'Remembers light/dark mode preference', expiry: '1 year' },
      { name: 'language', purpose: 'Remembers selected language', expiry: '1 year' },
      { name: 'region', purpose: 'Remembers selected region/country', expiry: '1 year' },
      { name: 'currency', purpose: 'Remembers preferred currency', expiry: '1 year' },
    ],
  },
  {
    id: 'marketing',
    name: 'Marketing Cookies',
    description: 'Used to deliver relevant ads and measure campaign effectiveness.',
    icon: Globe,
    cookies: [
      { name: '_fbp', purpose: 'Facebook Pixel - tracks conversions', expiry: '3 months' },
      { name: '_gcl_au', purpose: 'Google Ads - conversion tracking', expiry: '3 months' },
      { name: '_twclid', purpose: 'Twitter Ads - click tracking', expiry: '30 days' },
      { name: 'li_gc', purpose: 'LinkedIn Ads - conversion tracking', expiry: '6 months' },
    ],
  },
]

const faqs = [
  {
    q: 'What are cookies?',
    a: 'Cookies are small text files stored on your device when you visit a website. They help the site remember information about your visit.',
  },
  {
    q: 'Are cookies safe?',
    a: 'Yes, cookies cannot execute code or access other files on your device. They only store information you provide or that the website generates.',
  },
  {
    q: 'Can I disable cookies?',
    a: 'Yes, you can manage cookie preferences using our cookie banner or browser settings. Essential cookies cannot be disabled as they are required for the site to function.',
  },
  {
    q: 'What happens if I disable analytics cookies?',
    a: "The website will still function normally, but we won't be able to collect anonymous usage data to improve the site.",
  },
  {
    q: 'Do you use third-party cookies?',
    a: 'Yes, we use third-party cookies from Google Analytics, Facebook, Google Ads, and LinkedIn for analytics and advertising purposes.',
  },
  {
    q: 'How long are cookies stored?',
    a: 'Cookie expiration varies: session cookies expire when you close your browser, while persistent cookies can last from 1 minute to 2 years depending on their purpose.',
  },
  {
    q: 'Can I delete cookies?',
    a: 'Yes, you can delete cookies through your browser settings at any time. This may log you out of websites and reset preferences.',
  },
  {
    q: 'Do you track me across other websites?',
    a: 'Marketing cookies from third parties (Google, Facebook, LinkedIn) may track your activity across other websites for advertising purposes.',
  },
]

export default function CookiesPage() {
  return (
    <>
      <section
        className="section bg-gradient-to-b from-brand-50 via-white to-surface-50"
        aria-labelledby="cookie-hero-heading"
      >
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="primary" className="mb-4 inline-block">
              Legal
            </Badge>
            <h1
              id="cookie-hero-heading"
              className="display-xl font-bold text-surface-950 tracking-tight mb-6"
            >
              Cookie Policy
            </h1>
            <p className="display-sm text-surface-600 max-w-2xl mx-auto">
              Learn how Qubic International Travel uses cookies and similar technologies on our
              website.
            </p>
            <p className="text-sm text-surface-500 mt-4">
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

      <section className="section bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="heading-lg mb-6">What Are Cookies?</h2>
            <p className="body text-surface-600 leading-relaxed mb-4">
              Cookies are small text files stored on your device (computer, tablet, or mobile) when
              you visit a website. They help the site remember information about your visit, such as
              your preferences, login status, and browsing activity.
            </p>
            <p className="body text-surface-600 leading-relaxed mb-4">
              Cookies are widely used to make websites work more efficiently, provide a better user
              experience, and give website owners valuable insights into how their site is used.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-surface-50">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="heading-lg mb-6">Cookie Categories</h2>
            <div className="space-y-4">
              {cookieCategories.map((category, index) => (
                <div
                  key={category.id}
                  className="bg-white border border-surface-200 rounded-xl p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600">
                      {/* {category.icon} */}
                      <category.icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="heading-md mb-2">{category.name}</h3>
                      <p className="body text-surface-600">{category.description}</p>
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {category.cookies.map((cookie, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-surface-50">
                        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600">
                          {i + 1}
                        </div>
                        <div>
                          <p className="text-sm text-surface-900">{cookie.name}</p>
                          <p className="text-xs text-surface-500">{cookie.purpose}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="heading-lg mb-6">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-white border border-surface-200 rounded-xl p-4">
                  <h3 className="heading-sm mb-2">{faq.q}</h3>
                  <p className="body text-surface-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-gradient-to-r from-brand-600 via-brand-700 to-brand-800 py-20">
        <div className="container text-center">
          <Badge variant="accent" className="mb-4 mx-auto">
            Still Have Questions?
          </Badge>
          <h2 id="cta-heading" className="display-md font-bold text-white mb-6">
            Need More Information?
          </h2>
          <p className="display-sm text-brand-100 mb-10 max-w-2xl mx-auto">
            Our team is here to help with any questions about our cookie practices or privacy.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/privacy">
              <Button size="lg" variant="secondary" rightIcon={<ArrowRight className="w-5 h-5" />}>
                Read Privacy Policy
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
