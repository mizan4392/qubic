'use client'

import Link from 'next/link'
import { Calendar, MapPin, Clock, FileText, CheckCircle, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

interface GuideCardProps {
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
}

export function GuideCard({
  title,
  slug,
  country,
  description,
  content,
  requirements,
  steps,
  faqs,
  order,
  published,
}: GuideCardProps) {
  return (
    <Card variant="hover" className="p-6 lg:p-8 h-full flex flex-col">
      <div className="flex items-start gap-4 mb-6">
        <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600 text-3xl">
          📖
        </div>
        <div>
          <h3 className="heading-md mb-2">{title}</h3>
          <div className="flex items-center gap-3 text-sm text-surface-500">
            <span className="flex items-center gap-1">
              <span className="w-4 h-4" aria-hidden="true">
                🌍
              </span>
              {country}
            </span>
            <span className="flex items-center gap-1">
              <span className="w-4 h-4" aria-hidden="true">
                📄
              </span>
              {content.sections.length} sections
            </span>
          </div>
        </div>
      </div>
      <p className="body text-surface-600 mb-6 flex-1">{description}</p>

      <div className="border-t border-surface-200 pt-4">
        <h4 className="heading-sm font-semibold mb-4">What You'll Learn</h4>
        <ul className="space-y-2">
          {content.sections.map((section) => (
            <li key={section} className="flex items-center gap-2 body-sm text-surface-600">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-500" aria-hidden="true" />
              {section}
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-surface-200 pt-4">
        <h4 className="heading-sm font-semibold mb-4">Quick Facts</h4>
        <div className="flex flex-wrap gap-2">
          {requirements.slice(0, 3).map((req) => (
            <Badge
              key={req}
              variant="neutral"
              className="group-hover:bg-brand-100 group-hover:text-brand-700 transition-colors"
            >
              {req}
            </Badge>
          ))}
          {requirements.length > 3 && (
            <Badge variant="neutral">+{requirements.length - 3} more</Badge>
          )}
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-surface-200 flex items-center justify-between">
        <Link
          href={`/guides/${slug}`}
          className="link font-semibold inline-flex items-center gap-1"
        >
          Read Full Guide <span className="w-4 h-4 inline-block ml-1">→</span>
        </Link>
      </div>
    </Card>
  )
}

export default GuideCard
