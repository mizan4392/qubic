"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import { ADMIN_API } from "@/lib/api/admin"
import type {
  AdminPaginatedResponse,
  InquiryAdminDto,
  InquiryStatus,
  InquiryType,
} from "@/lib/types/api"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { ErrorState, LoadingState } from "@/components/states/EmptyState"

const PAGE_SIZE = 20
const statuses: Array<{ value: InquiryStatus | ""; label: string }> = [
  { value: "", label: "All statuses" },
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "closed", label: "Closed" },
]
const inquiryTypes: Array<{ value: InquiryType | ""; label: string }> = [
  { value: "", label: "All types" },
  { value: "contact", label: "General contact" },
  { value: "visa-assistance", label: "Visa assistance" },
  { value: "flight-ticket", label: "Flight ticket" },
]

const controlClass =
  "min-h-11 rounded-lg border border-surface-300 bg-white px-3 text-sm text-surface-800 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-brand-500"

function statusStyle(status: InquiryStatus): "brand" | "warning" | "neutral" {
  if (status === "new") return "warning"
  if (status === "contacted") return "brand"
  return "neutral"
}

function formatType(type?: string | null) {
  return inquiryTypes.find((option) => option.value === type)?.label ?? type ?? "Unspecified"
}

export function InquiryCollection() {
  const [response, setResponse] =
    useState<AdminPaginatedResponse<InquiryAdminDto> | null>(null)
  const [status, setStatus] = useState<InquiryStatus | "">("")
  const [type, setType] = useState<InquiryType | "">("")
  const [search, setSearch] = useState("")
  const [submittedSearch, setSubmittedSearch] = useState("")
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      setResponse(
        await ADMIN_API.inquiries({
          page,
          limit: PAGE_SIZE,
          sortBy: "createdAt",
          sortOrder: "DESC",
          status: status || undefined,
          inquiryType: type || undefined,
          search: submittedSearch || undefined,
        }),
      )
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to load inquiries.")
    } finally {
      setLoading(false)
    }
  }, [page, status, submittedSearch, type])

  useEffect(() => {
    void load()
  }, [load])

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setPage(1)
    setSubmittedSearch(search.trim())
  }

  const updateStatusFilter = (value: string) => {
    setStatus(value as InquiryStatus | "")
    setPage(1)
  }
  const updateTypeFilter = (value: string) => {
    setType(value as InquiryType | "")
    setPage(1)
  }

  return (
    <section className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-brand-700">Customer messages</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-surface-950">
          Inquiries
        </h1>
        <p className="mt-2 text-sm leading-6 text-surface-600">
          Private customer contact details and messages are visible to signed-in admins and editors.
        </p>
      </header>

      <form onSubmit={submitSearch} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(12rem,1fr)_12rem_12rem_auto]">
        <label className="sm:col-span-2 lg:col-span-1">
          <span className="sr-only">Search inquiries</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search name, email, phone, message..."
            className={`${controlClass} w-full`}
          />
        </label>
        <label>
          <span className="sr-only">Filter inquiries by status</span>
          <select value={status} onChange={(event) => updateStatusFilter(event.target.value)} className={`${controlClass} w-full`}>
            {statuses.map((option) => <option key={option.label} value={option.value}>{option.label}</option>)}
          </select>
        </label>
        <label>
          <span className="sr-only">Filter inquiries by type</span>
          <select value={type} onChange={(event) => updateTypeFilter(event.target.value)} className={`${controlClass} w-full`}>
            {inquiryTypes.map((option) => <option key={option.label} value={option.value}>{option.label}</option>)}
          </select>
        </label>
        <Button type="submit" className="w-full sm:w-auto">Search</Button>
      </form>

      {loading ? (
        <LoadingState message="Loading inquiries..." />
      ) : error ? (
        <ErrorState description={error} onRetry={() => void load()} />
      ) : response?.items.length ? (
        <>
          <div className="overflow-hidden rounded-2xl border border-surface-200 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-surface-200 bg-surface-50 text-xs font-semibold uppercase tracking-wide text-surface-500">
                  <tr>
                    <th scope="col" className="px-4 py-3">Sender</th>
                    <th scope="col" className="px-4 py-3">Type / service</th>
                    <th scope="col" className="px-4 py-3">Status</th>
                    <th scope="col" className="px-4 py-3">Received</th>
                    <th scope="col" className="px-4 py-3">Message</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-100">
                  {response.items.map((inquiry) => (
                    <tr key={inquiry.id} className="align-top hover:bg-surface-50">
                      <td className="min-w-52 px-4 py-4">
                        <Link href={`/admin/inquiries/${inquiry.id}`} className="font-semibold text-brand-700 underline-offset-4 hover:underline">
                          {inquiry.name}
                        </Link>
                        <p className="mt-1 break-all text-xs text-surface-600">{inquiry.email}</p>
                        {inquiry.phone && <p className="mt-1 text-xs text-surface-600">{inquiry.phone}</p>}
                      </td>
                      <td className="min-w-40 px-4 py-4">
                        <p className="font-medium text-surface-800">{formatType(inquiry.inquiryType)}</p>
                        {inquiry.service && <p className="mt-1 text-xs text-surface-500">{inquiry.service}</p>}
                      </td>
                      <td className="px-4 py-4">
                        <Badge variant={statusStyle(inquiry.status)}>{inquiry.status}</Badge>
                      </td>
                      <td className="min-w-36 px-4 py-4 text-surface-600">
                        {inquiry.createdAt ? new Date(inquiry.createdAt).toLocaleString() : "—"}
                      </td>
                      <td className="max-w-sm px-4 py-4 text-surface-600">
                        <p className="line-clamp-3 whitespace-pre-wrap">{inquiry.message || "No message provided."}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <nav aria-label="Inquiry pages" className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p aria-live="polite" className="text-sm text-surface-600">
              {response.total === 0 ? "No inquiries" : `Showing ${(page - 1) * PAGE_SIZE + 1}-${Math.min(page * PAGE_SIZE, response.total)} of ${response.total}`}
            </p>
            <div className="flex gap-2">
              <Button variant="outline" disabled={page <= 1 || loading} onClick={() => setPage((current) => Math.max(1, current - 1))}>
                Previous
              </Button>
              <span className="flex min-h-11 items-center px-2 text-sm text-surface-600">
                Page {response.page} of {Math.max(response.totalPages, 1)}
              </span>
              <Button variant="outline" disabled={page >= response.totalPages || loading} onClick={() => setPage((current) => current + 1)}>
                Next
              </Button>
            </div>
          </nav>
        </>
      ) : (
        <div className="rounded-2xl border border-dashed border-surface-300 bg-white px-6 py-12 text-center">
          <h2 className="font-semibold text-surface-900">No inquiries found</h2>
          <p className="mt-2 text-sm text-surface-600">
            {search || status || type
              ? "Try changing the search text or filters."
              : "New customer inquiries will appear here."}
          </p>
        </div>
      )}
    </section>
  )
}
