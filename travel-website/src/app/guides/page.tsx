import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/states/EmptyState'
import { ErrorState } from '@/components/states/ErrorState'
import { PUBLIC_API } from '@/lib/api/public'
import type { GuideArticle } from '@/lib/types/api'

export const revalidate = 60
export const metadata: Metadata = {
  title: 'Travel Guides',
  description: 'Expert visa and travel guides for destinations worldwide.',
}

export default async function GuidesPage() {
  let guides: GuideArticle[] = []
  let error = false
  try {
    const res = await PUBLIC_API.guides(1, 100)
    guides = res.items
  } catch {
    error = true
  }

  if (error) return <ErrorState title="Unable to load guides" />

  return (
    <div className="section">
      <div className="container">
        <div className="section-header">
          <Badge variant="primary" className="mb-4">Guides</Badge>
          <h1 className="section-title">Travel & Visa Guides</h1>
          <p className="section-subtitle">Expert guides to help you navigate visa and travel requirements.</p>
        </div>

        {guides.length === 0 ? (
          <EmptyState
            title="No guides available"
            description="Guides will appear here once published."
          />
        ) : (
          <div className="grid-auto-fit-md">
            {guides.map((guide) => (
              <Card key={guide.id} variant="hover" className="p-6">
                <Badge variant="neutral" className="mb-3">{guide.country || 'Guide'}</Badge>
                <h3 className="heading-md mb-2">{guide.title}</h3>
                <p className="body-sm text-surface-600 mb-4">{guide.description}</p>
                <Link href={`/guides/${guide.slug}`} className="text-brand-600 hover:text-brand-700 font-medium text-sm inline-flex items-center gap-1">
                  Read guide <ArrowRight className="w-4 h-4" />
                </Link>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
