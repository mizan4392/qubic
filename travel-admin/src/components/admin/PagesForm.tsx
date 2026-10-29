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
import { JsonField } from "../forms/JsonField"
import { Toast } from "../ui/Toast"
import { ADMIN_API } from "@/lib/api/admin"
import { slugify } from "@/lib/utils"
import { seoWarnings } from "@/lib/seo"
import type { ContentPageAdminDto } from "@/lib/types/api"

interface PagesFormProps {
  mode: "create" | "edit"
  initial?: ContentPageAdminDto | null
}

export function PagesForm({ mode, initial }: PagesFormProps) {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null)

  const [title, setTitle] = useState(initial?.title ?? "")
  const [slug, setSlug] = useState(initial?.slug ?? "")
  const [autoSlug, setAutoSlug] = useState(!initial)
  const [description, setDescription] = useState(initial?.description ?? "")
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
        description: description || null,
        content,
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
        ? await ADMIN_API.createPage(payload)
        : await ADMIN_API.updatePage(initial!.id, payload)

      setToast({
        message: mode === "create" ? "Page created." : "Page saved.",
        type: "success",
      })
      if (mode === "create") router.push(`/admin/pages/${saved.id}/edit`)
    } catch (error) {
      setToast({
        message: error instanceof Error ? error.message : "Failed to save page.",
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
          <div className="space-y-2">
            <label htmlFor="title" className="block text-sm font-medium text-surface-700">
              Title
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="About Us"
              required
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

          <div className="space-y-2">
            <label htmlFor="description" className="block text-sm font-medium text-surface-700">
              Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Learn about our mission and team."
              className="w-full resize-y rounded-lg border border-surface-300 bg-white px-4 py-2.5 text-sm text-surface-900 placeholder:text-surface-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
          </div>

          <OrderField value={order} onChange={setOrder} />

          <JsonField
            label="Flexible content"
            value={content}
            onChange={setContent}
            helpText="Optional structured content sections for the page."
          />
        </div>
      </div>

      <StatusSelector value={status} onChange={(value) => setPublished(value === "published")} />

      <SeoFields
        value={seo}
        onChange={(next) => setSeo((current) => ({ ...current, ...next }))}
        noindex={noindex}
        onNoindexChange={setNoindex}
        noindexSupported
        defaults={{ title: `${title || "Page"} | Qubic International Travel` }}
        siteName="Qubic International Travel"
        warnings={seoWarnings({
          title,
          description,
          body: description,
          seoTitle: seo.seoTitle,
          seoDescription: seo.seoDescription,
          seoImage: seo.seoImage,
          noindex,
        })}
      />

      <FormActions>
        <Button type="submit" variant="primary" disabled={saving} fullWidth>
          {saving ? "Saving..." : mode === "create" ? "Create page" : "Save changes"}
        </Button>
        <Button type="button" variant="outline" as="a" href="/admin/pages" fullWidth>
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