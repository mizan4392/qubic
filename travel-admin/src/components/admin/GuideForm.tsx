"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "../ui/Button"
import { FormActions } from "./FormActions"
import { StatusSelector, type Status } from "../forms/StatusSelector"
import { SlugField } from "../forms/SlugField"
import { SeoFields } from "../forms/SeoFields"
import { FeaturedField } from "../forms/FeaturedField"
import { OrderField } from "../forms/OrderField"
import { ArrayField } from "../forms/ArrayField"
import { ImageUrlPreview } from "../forms/ImageUrlPreview"
import { JsonField } from "../forms/JsonField"
import { Toast } from "../ui/Toast"
import { ADMIN_API } from "@/lib/api/admin"
import { slugify } from "@/lib/utils"
import { seoWarnings } from "@/lib/seo"
import type { GuideArticleAdminDto } from "@/lib/types/api"

interface GuideFormProps {
  mode: "create" | "edit"
  initial?: GuideArticleAdminDto | null
}

export function GuideForm({ mode, initial }: GuideFormProps) {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null)

  const [title, setTitle] = useState(initial?.title ?? "")
  const [slug, setSlug] = useState(initial?.slug ?? "")
  const [autoSlug, setAutoSlug] = useState(!initial)
  const [country, setCountry] = useState(initial?.country ?? "")
  const [description, setDescription] = useState(initial?.description ?? "")
  const [requirements, setRequirements] = useState(initial?.requirements ?? [])
  const [steps, setSteps] = useState(initial?.steps ?? [])
  const [faqs, setFaqs] = useState(initial?.faqs ?? [])
  const [content, setContent] = useState(initial?.content ?? {})
  const [order, setOrder] = useState(initial?.order ?? 0)
  const [published, setPublished] = useState(initial?.published ?? false)

  const [seo, setSeo] = useState({
    seoTitle: initial?.seoTitle ?? null,
    seoDescription: initial?.seoDescription ?? null,
    seoImage: initial?.seoImage ?? null,
  })
  const [noindex, setNoindex] = useState(initial?.noindex ?? false)
  const [slugError, setSlugError] = useState<string | undefined>()

  const handleTitleChange = (value: string) => {
    setTitle(value)
    if (autoSlug) setSlug(slugify(value))
  }

  const validateSlug = (s: string): string | undefined => {
    if (!s) return "Slug is required"
    if (!/^[a-z0-9-]+$/.test(s)) return "Only lowercase letters, numbers, and hyphens"
    if (s.startsWith("-") || s.endsWith("-") || s.includes("--")) return "Invalid slug format"
    return undefined
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const err = validateSlug(slug)
    if (err) {
      setSlugError(err)
      return
    }
    setSlugError(undefined)

    setSaving(true)
    try {
      const payload = {
        title,
        slug,
        country: country || null,
        description: description || null,
        content,
        requirements,
        steps,
        faqs,
        order,
        published,
        noindex,
        seo: {
          seoTitle: seo.seoTitle || null,
          seoDescription: seo.seoDescription || null,
          seoImage: seo.seoImage || null,
        },
      }

      const saved = mode === "create"
        ? await ADMIN_API.createGuide(payload)
        : await ADMIN_API.updateGuide(initial!.id, payload)

      setToast({
        message: mode === "create" ? "Guide created." : "Guide saved.",
        type: "success",
      })
      if (mode === "create") router.push(`/admin/guides/${saved.id}/edit`)
    } catch (error) {
      setToast({
        message: error instanceof Error ? error.message : "Failed to save guide.",
        type: "error",
      })
    } finally {
      setSaving(false)
    }
  }

  const status: Status = published ? "published" : "draft"

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-2xl border border-surface-200 bg-white p-5">
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="title" className="block text-sm font-medium text-surface-700">
                Title
              </label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="Schengen Visa Complete Guide"
                required
                className="w-full rounded-lg border border-surface-300 bg-white px-4 py-2.5 text-sm text-surface-900 placeholder:text-surface-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="country" className="block text-sm font-medium text-surface-700">
                Country/region
              </label>
              <input
                id="country"
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="Schengen Area"
                className="w-full rounded-lg border border-surface-300 bg-white px-4 py-2.5 text-sm text-surface-900 placeholder:text-surface-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>

            <SlugField
              value={slug}
              onChange={setSlug}
              error={slugError}
              autoDisabled={autoSlug}
              onToggleAuto={setAutoSlug}
            />

            <OrderField value={order} onChange={setOrder} />

            <div className="sm:col-span-2 space-y-2">
              <label htmlFor="description" className="block text-sm font-medium text-surface-700">
                Brief description
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                placeholder="Comprehensive guide to Schengen visa..."
                className="w-full resize-y rounded-lg border border-surface-300 bg-white px-4 py-2.5 text-sm text-surface-900 placeholder:text-surface-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>

            <ArrayField
              label="Requirements"
              values={requirements}
              onChange={setRequirements}
              placeholder="Valid passport"
              helpText="List required documents and conditions."
            />

            <ArrayField
              label="Steps"
              values={steps}
              onChange={setSteps}
              placeholder="Gather documents"
              helpText="Application steps and timeline."
            />

            <div className="sm:col-span-2 space-y-2">
              <label className="block text-sm font-medium text-surface-700">FAQs</label>
              <div className="space-y-2">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="flex gap-3">
                    <div className="flex-1 space-y-2">
                      <input
                        type="text"
                        value={faq.question}
                        onChange={(e) => {
                          const next = [...faqs]
                          next[idx] = { ...next[idx], question: e.target.value }
                          setFaqs(next)
                        }}
                        placeholder="How long?"
                        className="w-full rounded-lg border border-surface-300 bg-white px-3 py-2 text-sm text-surface-900 placeholder:text-surface-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                      />
                      <input
                        type="text"
                        value={faq.answer}
                        onChange={(e) => {
                          const next = [...faqs]
                          next[idx] = { ...next[idx], answer: e.target.value }
                          setFaqs(next)
                        }}
                        placeholder="90 days"
                        className="w-full rounded-lg border border-surface-300 bg-white px-3 py-2 text-sm text-surface-900 placeholder:text-surface-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setFaqs(faqs.filter((_, i) => i !== idx))}
                      className="mt-1 flex h-9 w-9 items-center justify-center rounded-lg text-surface-400 transition-colors hover:bg-red-50 hover:text-red-600"
                    >
                      ×
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setFaqs([...faqs, { question: "", answer: "" }])}
                  className="inline-flex items-center gap-2 text-sm font-medium text-brand-600 hover:text-brand-700"
                >
                  + Add FAQ
                </button>
              </div>
            </div>

            <JsonField
              label="Flexible content"
              value={content}
              onChange={setContent}
              helpText="Optional structured content sections."
            />
          </div>
        </div>
      </div>

      <StatusSelector value={status} onChange={(value) => setPublished(value === "published")} />

      <SeoFields
        value={seo}
        onChange={(next) => setSeo((current) => ({ ...current, ...next }))}
        noindex={noindex}
        onNoindexChange={setNoindex}
        noindexSupported
        defaults={{ title: `${title || "Guide"} | Qubic International Travel` }}
        siteName="Qubic International Travel"
        warnings={seoWarnings({
          title,
          description,
          body: description,
          seoTitle: seo.seoTitle,
          seoDescription: seo.seoDescription,
          seoImage: seo.seoImage,
          travelGuidance: true,
          noindex,
        })}
      />

      <FormActions>
        <Button type="submit" variant="primary" disabled={saving} fullWidth>
          {saving ? "Saving..." : mode === "create" ? "Create guide" : "Save changes"}
        </Button>
        <Button type="button" variant="outline" as="a" href="/admin/guides" fullWidth>
          Cancel
        </Button>
      </FormActions>

      {toast && (
        <div className="fixed bottom-4 right-4 z-50">
          <Toast message={toast.message} type={toast.type} onDismiss={() => setToast(null)} />
        </div>
      )}
    </form>
  )
}