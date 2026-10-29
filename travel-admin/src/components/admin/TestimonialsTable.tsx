"use client"

import { useState } from "react"
import Link from "next/link"
import { Pencil, Trash2, Star } from "lucide-react"
import { Table } from "../ui/Table"
import { Badge } from "../ui/Badge"
import { Button } from "../ui/Button"
import { ConfirmDialog } from "../forms/ConfirmDialog"
import { Toast } from "../ui/Toast"
import { ADMIN_API } from "@/lib/api/admin"
import type { TestimonialAdminDto } from "@/lib/types/api"

interface TestimonialsTableProps {
  data: TestimonialAdminDto[]
}

export function TestimonialsTable({ data }: TestimonialsTableProps) {
  const [items, setItems] = useState(data)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null)

  const handleDelete = async (id: string) => {
    try {
      await ADMIN_API.deleteTestimonial(id)
      setItems((prev) => prev.filter((item) => item.id !== id))
      setToast({ message: "Testimonial archived.", type: "success" })
    } catch (error) {
      setToast({
        message: error instanceof Error ? error.message : "Failed to archive testimonial.",
        type: "error",
      })
    } finally {
      setDeleteId(null)
    }
  }

  const columns = [
    {
      key: "name" as const,
      label: "Author",
      render: (value: string, row: TestimonialAdminDto) => (
        <div className="flex items-center gap-2">
          {row.imageUrl ? (
            <img
              src={row.imageUrl}
              alt={value}
              className="h-8 w-8 rounded-full object-cover"
              loading="lazy"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
          ) : (
            <div className="h-8 w-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-semibold">
              {value.split(' ')[0][0]}{value.split(' ')[1]?.[0] || ''}
            </div>
          )}
          <span className="font-semibold text-surface-900">{value}</span>
        </div>
      ),
    },
    {
      key: "role" as const,
      label: "Role",
      render: (value: string | null) => <span className="text-xs text-surface-500">{value || "—"}</span>,
    },
    {
      key: "rating" as const,
      label: "Rating",
      render: (value: number) => (
        <div className="flex items-center gap-1 text-amber-500">
          <Star className="h-4 w-4 fill-current" />
          <span className="text-sm font-medium text-surface-900">{value}</span>
        </div>
      ),
    },
    {
      key: "published" as const,
      label: "Status",
      render: (value: boolean) =>
        value ? <Badge variant="success">Published</Badge> : <Badge variant="neutral">Draft</Badge>,
    },
    {
      key: "order" as const,
      label: "Order",
    },
    {
      key: "updatedAt" as const,
      label: "Updated",
      render: (value?: string) => (value ? new Date(value).toLocaleDateString() : "—"),
    },
    {
      key: "id" as const,
      label: "",
      className: "text-right",
      render: (_: unknown, row: TestimonialAdminDto) => (
        <div className="flex justify-end gap-1">
          <Button
            as="a"
            href={`/admin/testimonials/${row.id}/edit`}
            variant="ghost"
            size="icon"
            aria-label="Edit testimonial"
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setDeleteId(row.id)}
            aria-label="Archive testimonial"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ]

  return (
    <>
      <Table
        columns={columns}
        data={items}
        rowKey={(row) => row.id}
        emptyMessage="No testimonials yet. Add your first testimonial to get started."
      />
      <ConfirmDialog
        open={deleteId !== null}
        title="Archive testimonial"
        description="This testimonial will be hidden from the public website but can be restored later."
        confirmLabel="Archive"
        cancelLabel="Cancel"
        variant="destructive"
        onConfirm={() => deleteId && handleDelete(deleteId)}
        onClose={() => setDeleteId(null)}
      />
      {toast && (
        <div className="fixed bottom-4 right-4 z-50">
          <Toast message={toast.message} type={toast.type} onDismiss={() => setToast(null)} />
        </div>
      )}
    </>
  )
}