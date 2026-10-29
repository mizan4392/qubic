"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import { Table } from "../ui/Table";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { ConfirmDialog } from "../forms/ConfirmDialog";
import { Toast } from "../ui/Toast";

export interface ContentItem {
  id: string;
  title: string;
  subtitle?: string | null;
  published: boolean;
  order?: number;
  updatedAt?: string;
}

interface ContentListProps {
  items: ContentItem[];
  editBase: string;
  noun: string;
  onArchive: (id: string) => Promise<void>;
}

export function ContentList({
  items,
  editBase,
  noun,
  onArchive,
}: ContentListProps) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"all" | "published" | "draft">("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const filtered = useMemo(
    () =>
      items.filter((item) => {
        const matchesSearch = `${item.title} ${item.subtitle ?? ""}`
          .toLowerCase()
          .includes(search.toLowerCase());
        const matchesStatus =
          status === "all" ||
          (status === "published" ? item.published : !item.published);
        return matchesSearch && matchesStatus;
      }),
    [items, search, status],
  );

  const archive = async () => {
    if (!deleteId) return;
    try {
      await onArchive(deleteId);
      setToast({ message: `${noun} archived.`, type: "success" });
    } catch (error) {
      setToast({
        message:
          error instanceof Error
            ? error.message
            : `Unable to archive ${noun.toLowerCase()}.`,
        type: "error",
      });
    } finally {
      setDeleteId(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="flex-1">
          <span className="sr-only">Search {noun.toLowerCase()}s</span>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={`Search ${noun.toLowerCase()}s`}
            className="w-full rounded-lg border border-surface-300 px-4 py-2.5 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </label>
        <label>
          <span className="sr-only">Filter by status</span>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value as typeof status)}
            className="h-full rounded-lg border border-surface-300 bg-white px-3 text-sm"
          >
            <option value="all">All statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </label>
      </div>
      <Table
        columns={[
          {
            key: "title",
            label: noun,
            render: (
              _value: ContentItem[keyof ContentItem],
              row: ContentItem,
            ) => (
              <div>
                <Link
                  href={`${editBase}/${row.id}/edit`}
                  className="font-semibold text-surface-900 hover:text-brand-700"
                >
                  {row.title}
                </Link>
                {row.subtitle && (
                  <p className="mt-0.5 text-xs text-surface-500">
                    {row.subtitle}
                  </p>
                )}
              </div>
            ),
          },
          {
            key: "published",
            label: "Status",
            render: (
              _value: ContentItem[keyof ContentItem],
              row: ContentItem,
            ) =>
              row.published ? (
                <Badge variant="success">Published</Badge>
              ) : (
                <Badge variant="neutral">Draft</Badge>
              ),
          },
          { key: "order", label: "Order" },
          {
            key: "updatedAt",
            label: "Updated",
            render: (
              _value: ContentItem[keyof ContentItem],
              row: ContentItem,
            ) =>
              row.updatedAt
                ? new Date(row.updatedAt).toLocaleDateString()
                : "—",
          },
          {
            key: "id",
            label: "Actions",
            className: "text-right",
            render: (
              _value: ContentItem[keyof ContentItem],
              row: ContentItem,
            ) => (
              <div className="flex justify-end">
                <Button
                  as="a"
                  href={`${editBase}/${row.id}/edit`}
                  variant="ghost"
                  size="icon"
                  aria-label={`Edit ${noun.toLowerCase()}`}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Archive ${noun.toLowerCase()}`}
                  onClick={() => setDeleteId(row.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ),
          },
        ]}
        data={filtered}
        rowKey={(row) => row.id}
        emptyMessage={`No matching ${noun.toLowerCase()}s.`}
      />
      <ConfirmDialog
        open={deleteId !== null}
        title={`Archive ${noun.toLowerCase()}`}
        description="This hides it from the public website. The record remains recoverable in the database."
        confirmLabel="Archive"
        variant="destructive"
        onConfirm={archive}
        onClose={() => setDeleteId(null)}
      />
      {toast && (
        <div className="fixed bottom-4 right-4 z-50">
          <Toast {...toast} onDismiss={() => setToast(null)} />
        </div>
      )}
    </div>
  );
}
