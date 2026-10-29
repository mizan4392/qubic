import { ChevronUp, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

export type SortDirection = "asc" | "desc" | null

interface Column<T> {
  key: keyof T
  label: string
  sortable?: boolean
  render?: {
    bivarianceHack(value: T[keyof T], row: T): React.ReactNode
  }["bivarianceHack"]
  className?: string
}

interface TableProps<T> {
  columns: Column<T>[]
  data: T[]
  sortKey?: keyof T | null
  sortDirection?: SortDirection
  onSort?: (key: keyof T) => void
  onRowClick?: (row: T) => void
  emptyMessage?: string
  rowKey: (row: T) => string
  className?: string
}

export function Table<T>({
  columns,
  data,
  sortKey,
  sortDirection,
  onSort,
  onRowClick,
  emptyMessage = "No items found.",
  rowKey,
  className,
}: TableProps<T>) {
  if (data.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-surface-300 bg-white px-6 py-12 text-center">
        <p className="text-sm text-surface-500">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className={cn("overflow-hidden rounded-2xl border border-surface-200 bg-white", className)}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-surface-200 bg-surface-50 text-left text-xs font-semibold uppercase tracking-[0.08em] text-surface-500">
              {columns.map((col) => (
                <th
                  key={String(col.key)}
                  className={cn(
                    "px-4 py-3 whitespace-nowrap",
                    col.sortable && onSort && "cursor-pointer select-none hover:text-surface-700",
                    col.className,
                  )}
                  onClick={() => col.sortable && onSort?.(col.key)}
                >
                  <div className="flex items-center gap-1.5">
                    {col.label}
                    {col.sortable && (
                      <span className="flex flex-col">
                        {sortKey === col.key ? (
                          sortDirection === "asc" ? (
                            <ChevronUp className="h-3 w-3 text-brand-600" />
                          ) : (
                            <ChevronDown className="h-3 w-3 text-brand-600" />
                          )
                        ) : (
                          <ChevronUp className="h-3 w-3 text-surface-300" />
                        )}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-100">
            {data.map((row) => (
              <tr
                key={rowKey(row)}
                className={cn(
                  "transition-colors",
                  onRowClick && "cursor-pointer hover:bg-surface-50",
                )}
                onClick={() => onRowClick?.(row)}
              >
                {columns.map((col) => (
                  <td
                    key={String(col.key)}
                    className={cn("px-4 py-3 whitespace-nowrap", col.className)}
                  >
                    {col.render ? col.render(row[col.key], row) : String(row[col.key] ?? "")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}