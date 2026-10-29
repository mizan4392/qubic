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
import type { DestinationAdminDto } from "@/lib/types/api"

interface DestinationFormProps {
  mode: "create" | "edit"
  initial?: DestinationAdminDto | null
}

export function DestinationForm({ mode, initial }: DestinationFormProps) {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null)

  const [title, setTitle] = useState(initial?.title ?? "")
  const [slug, setSlug] = useState(initial?.slug ?? "")
  const [autoSlug, setAutoSlug] = useState(!initial)
  const [country, setCountry] = useState(initial?.country ?? "")
  const [description, setDescription] = useState(initial?.description ?? "")
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl ?? "")
  const [price, setPrice] = useState(initial?.price ?? "")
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
    if (s.startsWith("-") || s.endsWith("-")) return "Cannot start or end with hyphen"
    if (s.includes("--")) return "No consecutive hyphens"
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
        imageUrl: imageUrl || null,
        price: price || null,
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
        ? await ADMIN_API.createDestination(payload)
        : await ADMIN_API.updateDestination(initial!.id, payload)

      setToast({ message: mode === "create" ? "Destination created." : "Destination saved.", type: "success" })
      if (mode === "create") router.push(`/admin/destinations/${saved.id}/edit`)
    } catch (error) {
      setToast({
        message: error instanceof Error ? error.message : "Failed to save destination.",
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
              placeholder="Bali, Indonesia"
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

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="country" className="block text-sm font-medium text-surface-700">
                Country
              </label>
              <input
                id="country"
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="Indonesia"
                className="w-full rounded-lg border border-surface-300 bg-white px-4 py-2.5 text-sm text-surface-900 placeholder:text-surface-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="price" className="block text-sm font-medium text-surface-700">
                Price range
              </label>
              <input
                id="price"
                type="text"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="$899+"
                className="w-full rounded-lg border border-surface-300 bg-white px-4 py-2.5 text-sm text-surface-900 placeholder:text-surface-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="description" className="block text-sm font-medium text-surface-700">
              Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              placeholder="Brief description of this destination..."
              className="w-full resize-y rounded-lg border border-surface-300 bg-white px-4 py-2.5 text-sm text-surface-900 placeholder:text-surface-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="imageUrl" className="block text-sm font-medium text-surface-700">
              Image URL
            </label>
            <input
              id="imageUrl"
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://example.com/bali.jpg"
              className="w-full rounded-lg border border-surface-300 bg-white px-4 py-2.5 text-sm text-surface-900 placeholder:text-surface-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
          </div>

          <OrderField value={order} onChange={setOrder} />
        </div>
      </div>

      <StatusSelector value={status} onChange={(value) => setPublished(value === "published")} />

      <SeoFields
        value={seo}
        onChange={(next) => setSeo((current) => ({ ...current, ...next }))}
        noindex={noindex}
        onNoindexChange={setNoindex}
        noindexSupported
        defaults={{ title: `${title || "Destination"} | Qubic International Travel` }}
        siteName="Qubic International Travel"
        warnings={seoWarnings({
          title,
          description,
          body: description,
          imageUrl,
          seoTitle: seo.seoTitle,
          seoDescription: seo.seoDescription,
          seoImage: seo.seoImage,
          noindex,
        })}
      />

      <FormActions>
        <Button type="submit" variant="primary" disabled={saving} fullWidth>
          {saving ? "Saving..." : mode === "create" ? "Create destination" : "Save changes"}
        </Button>
        <Button type="button" variant="outline" as="a" href="/admin/destinations" fullWidth>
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