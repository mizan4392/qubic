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
import { ServiceImageField } from "./ServiceImageField"
import { Toast } from "../ui/Toast"
import { ADMIN_API } from "@/lib/api/admin"
import { slugify } from "@/lib/utils"
import { seoWarnings } from "@/lib/seo"
import type { ServiceAdminDto } from "@/lib/types/api"

interface ServiceFormProps {
  mode: "create" | "edit"
  initial?: ServiceAdminDto | null
}

export function ServiceForm({ mode, initial }: ServiceFormProps) {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [uploadingImage, setUploadingImage] = useState(false)
  const [imageUploadPending, setImageUploadPending] = useState(false)
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle")
  const [saveMessage, setSaveMessage] = useState<string | undefined>()
  const [toast, setToast] = useState<{
    message: string
    type: "success" | "error"
  } | null>(null)

  const [title, setTitle] = useState(initial?.title ?? "")
  const [slug, setSlug] = useState(initial?.slug ?? "")
  const [autoSlug, setAutoSlug] = useState(!initial)
  const [description, setDescription] = useState(initial?.description ?? "")
  const [icon, setIcon] = useState(initial?.icon ?? "")
  const [imageUrl, setImageUrl] = useState<string | null>(initial?.imageUrl ?? null)
  const [imageAlt, setImageAlt] = useState(initial?.imageAlt ?? "")
  const [order, setOrder] = useState(initial?.order ?? 0)
  const [published, setPublished] = useState(initial?.published ?? false)
  const [content, setContent] = useState(initial?.content ?? {})
  const [seo, setSeo] = useState({
    seoTitle: initial?.seoTitle ?? null,
    seoDescription: initial?.seoDescription ?? null,
    seoImage: initial?.seoImage ?? null,
  })
  const [noindex, setNoindex] = useState(initial?.noindex ?? false)
  const [slugError, setSlugError] = useState<string | undefined>()

  const handleTitleChange = (value: string) => {
    setTitle(value)
    if (autoSlug) {
      setSlug(slugify(value))
    }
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
    if (imageUrl && !imageAlt.trim()) {
      setSaveStatus("error")
      setSaveMessage("Add a description for the service image before saving.")
      return
    }
    setSlugError(undefined)
    setSaveMessage(undefined)

    setSaving(true)
    setSaveStatus("saving")
    try {
      const payload = {
        title,
        slug,
        description: description || null,
        icon: icon || null,
        imageUrl,
        imageAlt: imageUrl ? imageAlt.trim() : null,
        order,
        published,
        noindex,
        content,
        seo: {
          seoTitle: seo.seoTitle || null,
          seoDescription: seo.seoDescription || null,
          seoImage: seo.seoImage || null,
        },
      }

      const saved = mode === "create"
        ? await ADMIN_API.createService(payload)
        : await ADMIN_API.updateService(initial!.id, payload)

      setSaveStatus("saved")
      setSaveMessage(mode === "create" ? "Service created." : "Service saved.")
      setToast({
        message: mode === "create" ? "Service created." : "Service saved.",
        type: "success",
      })

      if (mode === "create") {
        router.push(`/admin/services/${saved.id}/edit`)
      }
    } catch (error) {
      setSaveStatus("error")
      setSaveMessage(error instanceof Error ? error.message : "Failed to save service.")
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
              placeholder="Tourist Visa Assistance"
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
              rows={4}
              placeholder="Brief description of this service..."
              className="w-full resize-y rounded-lg border border-surface-300 bg-white px-4 py-2.5 text-sm text-surface-900 placeholder:text-surface-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="icon" className="block text-sm font-medium text-surface-700">
                Icon identifier
              </label>
              <input
                id="icon"
                type="text"
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                placeholder="passport"
                className="w-full rounded-lg border border-surface-300 bg-white px-4 py-2.5 text-sm text-surface-900 placeholder:text-surface-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>
            <OrderField value={order} onChange={setOrder} />
          </div>

          <ServiceImageField
            imageUrl={imageUrl}
            imageAlt={imageAlt}
            onImageUrlChange={setImageUrl}
            onImageAltChange={setImageAlt}
            onUploadingChange={setUploadingImage}
            onPendingUploadChange={setImageUploadPending}
          />

          <JsonField
            label="Flexible content"
            value={content}
            onChange={setContent}
            helpText="Optional structured data such as processing time or pricing."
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
        defaults={{ title: `${title || "Service"} | Qubic International Travel` }}
        siteName="Qubic International Travel"
        warnings={seoWarnings({
          title,
          description,
          body: description,
          seoTitle: seo.seoTitle,
          seoDescription: seo.seoDescription,
          seoImage: seo.seoImage,
          imageUrl,
          imageAlt,
          noindex,
        })}
      />

      <FormActions>
        <Button
          type="submit"
          variant="primary"
          disabled={saving || uploadingImage || imageUploadPending || saveStatus === "saving"}
          fullWidth
        >
          {uploadingImage
            ? "Uploading image..."
            : imageUploadPending
              ? "Upload image to continue"
            : saving
              ? "Saving..."
              : mode === "create"
                ? "Create service"
                : "Save changes"}
        </Button>
        <Button
          type="button"
          variant="outline"
          as="a"
          href="/admin/services"
          fullWidth
        >
          Cancel
        </Button>
      </FormActions>

      {saveMessage && (
        <p
          role={saveStatus === "error" ? "alert" : "status"}
          className={
            saveStatus === "error"
              ? "text-sm font-medium text-red-700"
              : "text-sm text-surface-600"
          }
        >
          {saveMessage}
        </p>
      )}

      {toast && (
        <div className="fixed bottom-4 right-4 z-50">
          <Toast message={toast.message} type={toast.type} onDismiss={() => setToast(null)} />
        </div>
      )}
    </form>
  )
}
