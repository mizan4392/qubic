import type { Metadata } from 'next'
import { EmptyState } from '@/components/states/EmptyState'
import { ErrorState } from '@/components/states/ErrorState'
import { PUBLIC_API } from '@/lib/api/public'
import type { Faq } from '@/lib/types/api'
import { buildStaticMetadata } from '@/lib/seo'

export const revalidate = 60
export const metadata: Metadata = buildStaticMetadata(
  'Frequently asked questions',
  'Answers to questions about the services and information published on this website.',
  '/faq',
)

export default async function FAQPage() {
  let faqs: Faq[] = []
  let error = false
  try {
    const res = await PUBLIC_API.faqs(1, 100)
    faqs = res.items
  } catch {
    error = true
  }

  if (error) return <ErrorState title="Unable to load FAQs" />

  return (
    <div className="section">
      <div className="container">
        <div className="section-header">
          <h1 className="section-title">Frequently Asked Questions</h1>
          <p className="section-subtitle">Find answers to common questions about our services.</p>
        </div>

        {faqs.length === 0 ? (
          <EmptyState
            title="No FAQs available"
            description="FAQs will appear here once published."
          />
        ) : (
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, i) => (
              <details
                key={faq.id}
                className="bg-white border border-surface-200 rounded-xl p-6 group"
              >
                <summary className="font-semibold text-surface-900 cursor-pointer list-none flex items-center justify-between">
                  <span>{faq.question}</span>
                  <span className="text-brand-600 group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 body text-surface-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
