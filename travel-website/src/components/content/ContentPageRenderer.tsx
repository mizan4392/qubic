'use client'

import { useState } from 'react'
import { ChevronDown, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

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

  // Track which sections are expanded by index
  const [expandedIndices, setExpandedIndices] = useState<Record<number, boolean>>({
    0: true, // Expand first section by default
  })

  const toggleSection = (index: number) => {
    setExpandedIndices((prev) => ({
      ...prev,
      [index]: !prev[index],
    }))
  }

  return (
    <div className="section bg-gradient-to-b from-surface-50 via-white to-surface-50">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-100 text-brand-700 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" /> About Qubic
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-surface-950 tracking-tight mb-6">
              {page.title}
            </h1>
            {page.description && (
              <p className="text-lg sm:text-xl text-surface-600 max-w-2xl mx-auto leading-relaxed">
                {page.description}
              </p>
            )}
          </div>

          {sections.length === 0 ? (
            <div className="rounded-2xl border border-surface-200 bg-white p-8 text-center shadow-sm">
              <p className="text-surface-600">Content coming soon.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {sections.map((section, i) => {
                const isExpanded = !!expandedIndices[i]

                return (
                  <div
                    key={i}
                    className={cn(
                      'rounded-2xl border bg-white shadow-sm transition-borders transition-shadow duration-300 ease-out overflow-hidden',
                      isExpanded ? 'border-brand-300 ring-2 ring-brand-500/10 shadow-md' : 'border-surface-200 hover:border-surface-300'
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => toggleSection(i)}
                      className="w-full px-6 py-5 sm:px-8 sm:py-6 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                      aria-expanded={isExpanded}
                    >
                      <h2 className="text-xl sm:text-2xl font-bold text-surface-950 tracking-tight">
                        {section.title || `Section ${i + 1}`}
                      </h2>
                      <div
                        className={cn(
                          'w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300',
                          isExpanded ? 'bg-brand-600 text-white rotate-180 shadow-md shadow-brand-500/25' : 'bg-surface-100 text-surface-700 hover:bg-surface-200'
                        )}
                        aria-hidden="true"
                      >
                        <ChevronDown className="w-5 h-5" />
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-0 border-t border-surface-100 animate-slide-down">
                        {section.content && (
                          <div className="text-base sm:text-lg text-surface-700 leading-relaxed whitespace-pre-wrap mt-4">
                            {section.content}
                          </div>
                        )}
                        {section.items && section.items.length > 0 && (
                          <ul className="space-y-3 mt-6">
                            {section.items.map((item, j) => (
                              <li key={j} className="flex items-start gap-3 text-base text-surface-700">
                                <span className="w-2 h-2 rounded-full bg-brand-600 mt-2 shrink-0 shadow-sm" aria-hidden="true" />
                                <span className="leading-relaxed">{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}