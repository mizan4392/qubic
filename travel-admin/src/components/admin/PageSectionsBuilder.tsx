"use client"

import { useState } from "react"
import { Plus, Trash2, ArrowUp, ArrowDown } from "lucide-react"

interface SectionItem {
  title: string
  content: string
  items: string[]
}

interface PageSectionsBuilderProps {
  value: Record<string, unknown>
  onChange: (value: Record<string, unknown>) => void
}

export function PageSectionsBuilder({ value, onChange }: PageSectionsBuilderProps) {
  const rawSections = Array.isArray(value.sections) ? value.sections : []
  
  const sections: SectionItem[] = rawSections.map((s: any) => ({
    title: typeof s?.title === "string" ? s.title : "",
    content: typeof s?.content === "string" ? s.content : "",
    items: Array.isArray(s?.items) ? s.items.map((i: any) => String(i)) : [],
  }))

  const updateSections = (newSections: SectionItem[]) => {
    onChange({ ...value, sections: newSections })
  }

  const addSection = () => {
    updateSections([...sections, { title: "", content: "", items: [] }])
  }

  const removeSection = (index: number) => {
    const copy = [...sections]
    copy.splice(index, 1)
    updateSections(copy)
  }

  const moveSection = (index: number, direction: "up" | "down") => {
    const target = direction === "up" ? index - 1 : index + 1
    if (target < 0 || target >= sections.length) return
    const copy = [...sections]
    const temp = copy[index]
    copy[index] = copy[target]
    copy[target] = temp
    updateSections(copy)
  }

  const updateSection = (index: number, field: keyof SectionItem, val: any) => {
    const copy = [...sections]
    copy[index] = { ...copy[index], [field]: val }
    updateSections(copy)
  }

  const addItem = (sectionIndex: number) => {
    const copy = [...sections]
    copy[sectionIndex].items.push("")
    updateSections(copy)
  }

  const removeItem = (sectionIndex: number, itemIndex: number) => {
    const copy = [...sections]
    copy[sectionIndex].items.splice(itemIndex, 1)
    updateSections(copy)
  }

  const updateItem = (sectionIndex: number, itemIndex: number, text: string) => {
    const copy = [...sections]
    copy[sectionIndex].items[itemIndex] = text
    updateSections(copy)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-surface-700">
          Page Sections (Heading & Description)
        </label>
        <button
          type="button"
          onClick={addSection}
          className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          <Plus size={15} aria-hidden="true" />
          Add section
        </button>
      </div>

      {sections.length === 0 ? (
        <div className="rounded-xl border border-dashed border-surface-300 bg-surface-50 p-6 text-center text-sm text-surface-500">
          No sections added yet. Click &ldquo;Add section&rdquo; to create expandable headings and descriptions.
        </div>
      ) : (
        <div className="space-y-4">
          {sections.map((sec, sIdx) => (
            <div
              key={sIdx}
              className="rounded-2xl border border-surface-200 bg-surface-50/70 p-5 space-y-4 relative group"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-surface-500">
                  Section #{sIdx + 1}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveSection(sIdx, "up")}
                    disabled={sIdx === 0}
                    className="p-1.5 rounded-lg border border-surface-300 bg-white text-surface-700 hover:bg-surface-100 disabled:opacity-40"
                    title="Move up"
                  >
                    <ArrowUp size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveSection(sIdx, "down")}
                    disabled={sIdx === sections.length - 1}
                    className="p-1.5 rounded-lg border border-surface-300 bg-white text-surface-700 hover:bg-surface-100 disabled:opacity-40"
                    title="Move down"
                  >
                    <ArrowDown size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSection(sIdx)}
                    className="p-1.5 rounded-lg border border-red-200 bg-white text-red-600 hover:bg-red-50 ml-2"
                    title="Remove section"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-surface-700">Heading</label>
                <input
                  type="text"
                  value={sec.title}
                  onChange={(e) => updateSection(sIdx, "title", e.target.value)}
                  placeholder="e.g. Our Mission"
                  className="w-full rounded-xl border border-surface-300 bg-white px-3.5 py-2.5 text-sm text-surface-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-surface-700">Description</label>
                <textarea
                  value={sec.content}
                  onChange={(e) => updateSection(sIdx, "content", e.target.value)}
                  rows={3}
                  placeholder="Detailed description shown when expanded..."
                  className="w-full resize-y rounded-xl border border-surface-300 bg-white px-3.5 py-2.5 text-sm text-surface-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                />
              </div>

              <div className="space-y-2 pt-2 border-t border-surface-200">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-medium text-surface-700">Bullet points (Optional)</label>
                  <button
                    type="button"
                    onClick={() => addItem(sIdx)}
                    className="text-xs font-semibold text-brand-600 hover:text-brand-700 inline-flex items-center gap-1"
                  >
                    <Plus size={13} /> Add bullet
                  </button>
                </div>
                {sec.items.length > 0 && (
                  <div className="space-y-2">
                    {sec.items.map((item, iIdx) => (
                      <div key={iIdx} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={item}
                          onChange={(e) => updateItem(sIdx, iIdx, e.target.value)}
                          placeholder="Bullet point item..."
                          className="w-full rounded-lg border border-surface-300 bg-white px-3 py-2 text-xs text-surface-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                        />
                        <button
                          type="button"
                          onClick={() => removeItem(sIdx, iIdx)}
                          className="p-2 rounded-lg border border-surface-300 bg-white text-surface-500 hover:text-red-600 hover:bg-surface-100"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}