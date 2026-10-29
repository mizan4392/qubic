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
import type { DestinationAdminDto } from "@/lib/types/api"

interface DestinationsTableProps {
  data: DestinationAdminDto[]
}

export function DestinationsTable({ data }: DestinationsTableProps) {
  const [items, setItems] = useState(data)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null)

  const handleDelete = async (id: string) => {
    try {
      await ADMIN_API.deleteDestination(id)
      setItems((prev) => prev.filter((item) => item.id !== id))
      setToast({ message: "Destination archived.", type: "success" })
    } catch (error) {
      setToast({
        message: error instanceof Error ? error.message : "Failed to archive destination.",
        type: "error",
      })
    } finally {
      setDeleteId(null)
    }
  }

  const columns = [
    {
      key: "title" as const,
      label: "Title",
      render: (value: string, row: DestinationAdminDto) => (
        <div className="min-w-[200px]">
          <Link
            href={`/admin/destinations/${row.id}/edit`}
            className="font-semibold text-surface-900 hover:text-brand-600"
          >
            {value}
          </Link>
          <p className="mt-0.5 truncate text-xs text-surface-400">{row.slug}</p>
        </div>
      ),
    },
    {
      key: "country" as const,
      label: "Country",
      render: (value: string | null) => value || "—",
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
      render: (_: unknown, row: DestinationAdminDto) => (
        <div className="flex justify-end gap-1">
          <Button
            as="a"
            href={`/admin/destinations/${row.id}/edit`}
            variant="ghost"
            size="icon"
            aria-label="Edit destination"
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setDeleteId(row.id)}
            aria-label="Archive destination"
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
        emptyMessage="No destinations yet. Add your first destination to get started."
      />
      <ConfirmDialog
        open={deleteId !== null}
        title="Archive destination"
        description="This destination will be hidden from the public website but can be restored later."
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