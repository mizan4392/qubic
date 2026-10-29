"use client"

import { useState } from "react"
import Link from "next/link"
import { Pencil, Trash2 } from "lucide-react"
import { Table } from "../ui/Table"
import { Badge } from "../ui/Badge"
import { Button } from "../ui/Button"
import { ConfirmDialog } from "../forms/ConfirmDialog"
import { Toast } from "../ui/Toast"
import { ADMIN_API } from "@/lib/api/admin"
import type { FaqAdminDto } from "@/lib/types/api"

interface FaqsTableProps {
  data: FaqAdminDto[]
}

export function FaqsTable({ data }: FaqsTableProps) {
  const [items, setItems] = useState(data)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null)

  const handleDelete = async (id: string) => {
    try {
      await ADMIN_API.deleteFaq(id)
      setItems((prev) => prev.filter((item) => item.id !== id))
      setToast({ message: "FAQ archived.", type: "success" })
    } catch (error) {
      setToast({
        message: error instanceof Error ? error.message : "Failed to archive FAQ.",
        type: "error",
      })
    } finally {
      setDeleteId(null)
    }
  }

  const columns = [
    {
      key: "question" as const,
      label: "Question",
      render: (value: string, row: FaqAdminDto) => (
        <div className="min-w-[200px]">
          <Link
            href={`/admin/faqs/${row.id}/edit`}
            className="font-semibold text-surface-900 hover:text-brand-600"
          >
            {value}
          </Link>
        </div>
      ),
    },
    {
      key: "order" as const,
      label: "Order",
    },
    {
      key: "published" as const,
      label: "Status",
      render: (value: boolean) =>
        value ? <Badge variant="success">Published</Badge> : <Badge variant="neutral">Draft</Badge>,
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
      render: (_: unknown, row: FaqAdminDto) => (
        <div className="flex justify-end gap-1">
          <Button
            as="a"
            href={`/admin/faqs/${row.id}/edit`}
            variant="ghost"
            size="icon"
            aria-label="Edit FAQ"
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setDeleteId(row.id)}
            aria-label="Archive FAQ"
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
        emptyMessage="No FAQs yet. Add your first FAQ to get started."
      />
      <ConfirmDialog
        open={deleteId !== null}
        title="Archive FAQ"
        description="This FAQ will be hidden from the public website but can be restored later."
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