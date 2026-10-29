"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "../ui/Button"
import { FormActions } from "./FormActions"
import { StatusSelector, type Status } from "../forms/StatusSelector"
import { OrderField } from "../forms/OrderField"
import { JsonField } from "../forms/JsonField"
import { Toast } from "../ui/Toast"
import { ADMIN_API } from "@/lib/api/admin"
import type { FaqAdminDto } from "@/lib/types/api"

interface FaqFormProps {
  mode: "create" | "edit"
  initial?: FaqAdminDto | null
}

export function FaqForm({ mode, initial }: FaqFormProps) {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null)

  const [question, setQuestion] = useState(initial?.question ?? "")
  const [answer, setAnswer] = useState(initial?.answer ?? "")
  const [order, setOrder] = useState(initial?.order ?? 0)
  const [published, setPublished] = useState(initial?.published ?? false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const payload = {
        question,
        answer,
        order,
        published,
      }

      const saved = mode === "create"
        ? await ADMIN_API.createFaq(payload)
        : await ADMIN_API.updateFaq(initial!.id, payload)

      setToast({
        message: mode === "create" ? "FAQ created." : "FAQ saved.",
        type: "success",
      })
      if (mode === "create") router.push(`/admin/faqs/${saved.id}/edit`)
    } catch (error) {
      setToast({
        message: error instanceof Error ? error.message : "Failed to save FAQ.",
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
            <label htmlFor="question" className="block text-sm font-medium text-surface-700">
              Question
            </label>
            <input
              id="question"
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="How long does visa processing take?"
              required
              className="w-full rounded-lg border border-surface-300 bg-white px-4 py-2.5 text-sm text-surface-900 placeholder:text-surface-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="answer" className="block text-sm font-medium text-surface-700">
              Answer
            </label>
            <textarea
              id="answer"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              rows={6}
              placeholder="Processing times vary by country..."
              required
              className="w-full resize-y rounded-lg border border-surface-300 bg-white px-4 py-2.5 text-sm text-surface-900 placeholder:text-surface-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
          </div>

          <OrderField value={order} onChange={setOrder} />
        </div>
      </div>

      <StatusSelector value={status} onChange={(value) => setPublished(value === "published")} />

      <FormActions>
        <Button type="submit" variant="primary" disabled={saving} fullWidth>
          {saving ? "Saving..." : mode === "create" ? "Create FAQ" : "Save changes"}
        </Button>
        <Button type="button" variant="outline" as="a" href="/admin/faqs" fullWidth>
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