import { type ReactNode } from 'react'
import { Card } from '@/components/ui/Card'

interface ContentSection {
  type?: string
  title?: string
  content?: string
  items?: string[]
}

interface ContentPageData {
  title: string
  description?: string | null
  content: Record<string, unknown>
}

export function ContentPageRenderer({ page }: { page: ContentPageData }) {
  const content = page.content || {}
  const sections = Array.isArray(content.sections)
    ? (content.sections as ContentSection[])
    : []

  return (
    <div className="section">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <h1 className="display-lg text-surface-950 mb-6">{page.title}</h1>
          {page.description && (
            <p className="body-lg text-surface-600 mb-8">{page.description}</p>
          )}

          {sections.length === 0 ? (
            <Card variant="padded">
              <p className="body text-surface-600">Content coming soon.</p>
            </Card>
          ) : (
            <div className="space-y-8">
              {sections.map((section, i) => (
                <Card key={i} variant="padded">
                  {section.title && (
                    <h2 className="heading-lg mb-4">{section.title}</h2>
                  )}
                  {section.content && (
                    <div className="body text-surface-600 whitespace-pre-wrap">
                      {section.content}
                    </div>
                  )}
                  {section.items && section.items.length > 0 && (
                    <ul className="space-y-2 mt-4">
                      {section.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-3 body text-surface-700">
                          <span className="text-brand-600 mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
