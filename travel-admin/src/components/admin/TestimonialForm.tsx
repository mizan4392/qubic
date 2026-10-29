"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "../ui/Button"
import { FormActions } from "./FormActions"
import { StatusSelector, type Status } from "../forms/StatusSelector"
import { SlugField } from "../forms/SlugField"
import { OrderField } from "../forms/OrderField"
import { ImageUrlPreview } from "../forms/ImageUrlPreview"
import { JsonField } from "../forms/JsonField"
import { Toast } from "../ui/Toast"
import { ADMIN_API } from "@/lib/api/admin"
import { slugify } from "@/lib/utils"
import type { TestimonialAdminDto } from "@/lib/types/api"

interface TestimonialFormProps {
  mode: "create" | "edit"
  initial?: TestimonialAdminDto | null
}

export function TestimonialForm({ mode, initial }: TestimonialFormProps) {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null)

  const [name, setName] = useState(initial?.name ?? "")
  const [role, setRole] = useState(initial?.role ?? "")
  const [text, setText] = useState(initial?.text ?? "")
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl ?? "")
  const [rating, setRating] = useState(initial?.rating ?? 5)
  const [order, setOrder] = useState(initial?.order ?? 0)
  const [published, setPublished] = useState(initial?.published ?? false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const payload = {
        name,
        role: role || null,
        text,
        imageUrl: imageUrl || null,
        rating,
        order,
        published,
      }

      const saved = mode === "create"
        ? await ADMIN_API.createTestimonial(payload)
        : await ADMIN_API.updateTestimonial(initial!.id, payload)

      setToast({
        message: mode === "create" ? "Testimonial created." : "Testimonial saved.",
        type: "success",
      })
      if (mode === "create") router.push(`/admin/testimonials/${saved.id}/edit`)
    } catch (error) {
      setToast({
        message: error instanceof Error ? error.message : "Failed to save testimonial.",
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
              <label htmlFor="name" className="block text-sm font-medium text-surface-700">
                Author name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                required
                className="w-full rounded-lg border border-surface-300 bg-white px-4 py-2.5 text-sm text-surface-900 placeholder:text-surface-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="role" className="block text-sm font-medium text-surface-700">
                Role/title
              </label>
              <input
                id="role"
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Frequent Business Traveler"
                className="w-full rounded-lg border border-surface-300 bg-white px-4 py-2.5 text-sm text-surface-900 placeholder:text-surface-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>

            <div className="sm:col-span-2 space-y-2">
              <label htmlFor="text" className="block text-sm font-medium text-surface-700">
                Testimonial text
              </label>
              <textarea
                id="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={4}
                placeholder="Qubic made my business visa process seamless..."
                required
                className="w-full resize-y rounded-lg border border-surface-300 bg-white px-4 py-2.5 text-sm text-surface-900 placeholder:text-surface-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="rating" className="block text-sm font-medium text-surface-700">
                Rating (1-5)
              </label>
              <input
                id="rating"
                type="number"
                min="1"
                max="5"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full rounded-lg border border-surface-300 bg-white px-4 py-2.5 text-sm text-surface-900 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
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
                placeholder="https://example.com/jane.jpg"
                className="w-full rounded-lg border border-surface-300 bg-white px-4 py-2.5 text-sm text-surface-900 placeholder:text-surface-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>

            <OrderField value={order} onChange={setOrder} />
          </div>
        </div>
      </div>

      <ImageUrlPreview url={imageUrl || null} label="Author image preview" />

      <div className="space-y-2">
        <StatusSelector value={status} onChange={(value) => setPublished(value === "published")} />
        <p className="text-sm text-amber-800">
          Only publish a testimonial after verifying it is genuine and obtaining permission to use it. The API does not currently store a separate approval record.
        </p>
      </div>

      <FormActions>
        <Button type="submit" variant="primary" disabled={saving} fullWidth>
          {saving ? "Saving..." : mode === "create" ? "Create testimonial" : "Save changes"}
        </Button>
        <Button type="button" variant="outline" as="a" href="/admin/testimonials" fullWidth>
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