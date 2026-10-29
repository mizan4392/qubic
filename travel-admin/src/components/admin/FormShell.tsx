import { ReactNode } from "react"
import { SaveBanner } from "../forms/SaveBanner"
import { Button } from "../ui/Button"

interface FormShellProps {
  title: string
  description?: string
  backHref: string
  saveStatus: "idle" | "saving" | "saved" | "error"
  saveMessage?: string
  onRetry?: () => void
  children: ReactNode
  actions?: ReactNode
}

export function FormShell({
  title,
  description,
  backHref,
  saveStatus,
  saveMessage,
  onRetry,
  children,
  actions,
}: FormShellProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Button
            as="a"
            href={backHref}
            variant="ghost"
            size="sm"
            leftIcon={<svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" /></svg>}
          >
            Back
          </Button>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-surface-950 sm:text-3xl">
            {title}
          </h1>
          {description && (
            <p className="mt-2 max-w-2xl text-sm leading-6 text-surface-600">
              {description}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {actions}
        </div>
      </div>

      <SaveBanner
        status={saveStatus}
        message={saveMessage}
        onRetry={onRetry}
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">{children}</div>
        <aside className="space-y-6 lg:sticky lg:top-[calc(4.5rem+1.5rem)] lg:self-start">
          {actions && (
            <div className="rounded-2xl border border-surface-200 bg-white p-5">
              <h3 className="text-sm font-semibold text-surface-900">Actions</h3>
              <div className="mt-4 space-y-3">{actions}</div>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}