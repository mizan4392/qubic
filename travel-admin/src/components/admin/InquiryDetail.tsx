"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import { ADMIN_API } from "@/lib/api/admin"
import type { InquiryAdminDto, InquiryStatus } from "@/lib/types/api"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { ErrorState, LoadingState } from "@/components/states/EmptyState"

const inquiryStatusOptions: InquiryStatus[] = ["new", "contacted", "closed"]

function humanize(value?: string | null) {
  if (!value) return "Unspecified"
  return value.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ")
}

function formatDate(value?: string | null) {
  if (!value) return null
  const parsed = new Date(value)
  return Number.isNaN(parsed.getTime()) ? value : parsed.toLocaleString()
}

export function InquiryDetail({ id }: { id: string }) {
  const [inquiry, setInquiry] = useState<InquiryAdminDto | null>(null)
  const [status, setStatus] = useState<InquiryStatus>("new")
  const [adminNotes, setAdminNotes] = useState("")
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const record = await ADMIN_API.getInquiry(id)
      setInquiry(record)
      setStatus(record.status)
      setAdminNotes(record.adminNotes ?? "")
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to load this inquiry.")
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    void load()
  }, [load])

  const save = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSaving(true)
    setFeedback(null)
    setError(null)
    try {
      const updated = await ADMIN_API.updateInquiry(id, {
        status,
        adminNotes: adminNotes.trim() || null,
      })
      setInquiry(updated)
      setStatus(updated.status)
      setAdminNotes(updated.adminNotes ?? "")
      setFeedback("Inquiry updated.")
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to update this inquiry.")
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <LoadingState message="Loading inquiry..." />
  if (error && !inquiry) {
    return <ErrorState title="Unable to load inquiry" description={error} onRetry={() => void load()} />
  }
  if (!inquiry) {
    return <ErrorState title="Inquiry not found" description="This inquiry may have been removed." />
  }

  const departure = formatDate(inquiry.departureDate)
  const returnDate = formatDate(inquiry.returnDate)
  const received = formatDate(inquiry.createdAt)

  return (
    <section className="mx-auto max-w-5xl space-y-6">
      <header>
        <Link href="/admin/inquiries" className="text-sm font-medium text-brand-700 underline-offset-4 hover:underline">
          ← All inquiries
        </Link>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-brand-700">Inquiry details</p>
            <h1 className="mt-1 break-words text-3xl font-bold tracking-tight text-surface-950">
              {inquiry.name}
            </h1>
          </div>
          <Badge variant={inquiry.status === "new" ? "warning" : inquiry.status === "contacted" ? "brand" : "neutral"}>
            {inquiry.status}
          </Badge>
        </div>
      </header>

      {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      {feedback && <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">{feedback}</p>}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,0.7fr)]">
        <article className="space-y-6">
          <section aria-labelledby="message-title" className="rounded-2xl border border-surface-200 bg-white p-5 sm:p-6">
            <h2 id="message-title" className="font-semibold text-surface-900">Original message</h2>
            <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-surface-700">
              {inquiry.message || "No message was provided."}
            </p>
          </section>

          <section aria-labelledby="travel-title" className="rounded-2xl border border-surface-200 bg-white p-5 sm:p-6">
            <h2 id="travel-title" className="font-semibold text-surface-900">Inquiry details</h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <Detail label="Request type" value={humanize(inquiry.inquiryType)} />
              <Detail label="Service" value={inquiry.service || "Not specified"} />
              <Detail label="Origin" value={inquiry.origin || "Not provided"} />
              <Detail label="Destination" value={inquiry.destination || "Not provided"} />
              <Detail label="Departure date" value={departure || "Not provided"} />
              <Detail label="Return date" value={returnDate || "Not provided"} />
              <Detail label="Received" value={received || "Unknown"} />
            </dl>
          </section>
        </article>

        <aside className="space-y-6">
          <section aria-labelledby="contact-title" className="rounded-2xl border border-surface-200 bg-white p-5 sm:p-6">
            <h2 id="contact-title" className="font-semibold text-surface-900">Sender contact</h2>
            <dl className="mt-4 space-y-4">
              <Detail label="Name" value={inquiry.name} />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-surface-500">Email</dt>
                <dd className="mt-1 break-all text-sm">
                  <a className="text-brand-700 underline-offset-4 hover:underline" href={`mailto:${inquiry.email}`}>{inquiry.email}</a>
                </dd>
              </div>
              {inquiry.phone && (
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-surface-500">Phone</dt>
                  <dd className="mt-1 text-sm">
                    <a className="text-brand-700 underline-offset-4 hover:underline" href={`tel:${inquiry.phone}`}>{inquiry.phone}</a>
                  </dd>
                </div>
              )}
            </dl>
          </section>

          <form onSubmit={save} className="space-y-5 rounded-2xl border border-surface-200 bg-white p-5 sm:p-6">
            <div>
              <h2 className="font-semibold text-surface-900">Internal follow-up</h2>
              <p className="mt-1 text-xs leading-5 text-surface-500">Private to authorized admins and editors. Do not include payment or identity-document data.</p>
            </div>
            <div className="space-y-2">
              <label htmlFor="inquiry-status" className="block text-sm font-medium text-surface-700">Status</label>
              <select id="inquiry-status" value={status} onChange={(event) => setStatus(event.target.value as InquiryStatus)} className="min-h-11 w-full rounded-lg border border-surface-300 bg-white px-3 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-brand-500">
                {inquiryStatusOptions.map((option) => <option key={option} value={option}>{humanize(option)}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label htmlFor="admin-notes" className="block text-sm font-medium text-surface-700">Private admin notes</label>
              <textarea
                id="admin-notes"
                value={adminNotes}
                onChange={(event) => setAdminNotes(event.target.value)}
                maxLength={2000}
                rows={7}
                aria-describedby="admin-notes-help"
                className="w-full resize-y rounded-lg border border-surface-300 px-3 py-2.5 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
              <p id="admin-notes-help" className="text-xs text-surface-500">{adminNotes.length}/2000 characters</p>
            </div>
            <Button type="submit" disabled={saving} className="w-full">
              {saving ? "Saving..." : "Save status and notes"}
            </Button>
          </form>
        </aside>
      </div>
    </section>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-semibold uppercase tracking-wide text-surface-500">{label}</dt>
      <dd className="mt-1 break-words text-sm text-surface-800">{value}</dd>
    </div>
  )
}
