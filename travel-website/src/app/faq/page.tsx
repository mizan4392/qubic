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
          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <details
                key={faq.id}
                className="group bg-white border border-surface-200 rounded-2xl p-6 sm:p-8 shadow-travel-sm transition-shadow transition-borders duration-300 ease-out hover:shadow-travel-md hover:border-brand-300/50"
              >
                <summary className="font-semibold text-surface-900 cursor-pointer list-none flex items-center justify-between">
                  <span>{faq.question}</span>
                  <span className="w-6 h-6 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center group-open:bg-brand-600 group-open:text-white transition-transform duration-200 ease-out">
                    ▼
                  </span>
                </summary>
                <p className="mt-5 body text-surface-600 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
