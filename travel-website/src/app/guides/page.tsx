import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/states/EmptyState'
import { ErrorState } from '@/components/states/ErrorState'
import { PUBLIC_API } from '@/lib/api/public'
import type { GuideArticle } from '@/lib/types/api'
import { buildStaticMetadata } from '@/lib/seo'

export const revalidate = 60
export const metadata: Metadata = buildStaticMetadata(
  'Travel guides',
  'Read the travel and visa guides published on this website.',
  '/guides',
)

export default async function GuidesPage() {
  let guides: GuideArticle[] = []
  let error = false
  try {
    const res = await PUBLIC_API.guides(1, 100)
    guides = res.items.filter((guide) => guide.published !== false)
  } catch {
    error = true
  }

  if (error) return <ErrorState title="Unable to load guides" />

  return (
    <div className="section">
      <div className="container">
        <div className="section-header">
          <Badge variant="primary" className="mb-4">
            Guides
          </Badge>
          <h1 className="section-title">Travel & Visa Guides</h1>
          <p className="section-subtitle">
            Read the travel and visa information published for these destinations.
          </p>
        </div>

        {guides.length === 0 ? (
          <EmptyState
            title="No guides available"
            description="Guides will appear here once published."
          />
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((guide) => (
              <Card key={guide.id} variant="interactive" className="p-6 sm:p-8 h-full flex flex-col overflow-hidden">
                <Badge variant="neutral" className="mb-3">
                  {guide.country || 'Guide'}
                </Badge>
                <h3 className="heading-md mb-2 group-hover:text-brand-600 transition-colors">
                  {guide.title}
                </h3>
                <p className="body-sm text-surface-600 line-clamp-2 leading-relaxed flex-1 mb-6">
                  {guide.description}
                </p>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 group-hover:gap-2.5 transition-gap duration-150 ease-out"
                >
                  Read guide <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
