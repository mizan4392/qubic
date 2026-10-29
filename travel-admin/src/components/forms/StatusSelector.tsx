import { Badge } from "../ui/Badge"

export type Status = "draft" | "published"

interface StatusSelectorProps {
  value: Status
  onChange: (status: Status) => void
  disabled?: boolean
}

const statusConfig: Record<Status, { label: string; variant: "default" | "success" | "warning" | "error" | "neutral" }> = {
  draft: { label: "Draft", variant: "neutral" },
  published: { label: "Published", variant: "success" },
}

export function StatusSelector({ value, onChange, disabled }: StatusSelectorProps) {
  const config = statusConfig[value]

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-semibold uppercase tracking-[0.1em] text-surface-400">
        Status
      </span>
      <Badge variant={config.variant} className="gap-1.5">
        {config.label}
      </Badge>
      <div className="flex rounded-lg border border-surface-200 p-0.5 text-xs font-medium">
        {(["draft", "published"] as Status[]).map((status) => {
          const isActive = status === value
          return (
            <button
              key={status}
              type="button"
              disabled={disabled}
              onClick={() => onChange(status)}
              className={`rounded-md px-3 py-1 transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                isActive
                  ? status === "published"
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-surface-200 text-surface-800"
                  : "text-surface-500 hover:bg-surface-50"
              }`}
            >
              {statusConfig[status].label}
            </button>
          )
        })}
      </div>
    </div>
  )
}