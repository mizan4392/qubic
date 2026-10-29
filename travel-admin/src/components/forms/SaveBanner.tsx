import { CheckCircle2, AlertTriangle, Loader2, X } from "lucide-react"
import { Button } from "../ui/Button"

interface SaveBannerProps {
  status: "idle" | "saving" | "saved" | "error"
  message?: string
  onRetry?: () => void
  onDismiss?: () => void
}

export function SaveBanner({ status, message, onRetry, onDismiss }: SaveBannerProps) {
  if (status === "idle") return null

  return (
    <div
      role={status === "error" ? "alert" : "status"}
      aria-live="polite"
      className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm shadow-sm ${
        status === "saving"
          ? "border-brand-200 bg-brand-50 text-brand-800"
          : status === "saved"
            ? "border-emerald-200 bg-emerald-50 text-emerald-800"
            : "border-red-200 bg-red-50 text-red-800"
      }`}
    >
      <div className="flex items-center gap-3">
        {status === "saving" && (
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
        )}
        {status === "saved" && (
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
        )}
        {status === "error" && (
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        )}
        <div>
          <p className="font-semibold">
            {status === "saving"
              ? "Saving changes..."
              : status === "saved"
                ? "Saved"
                : "Save failed"}
          </p>
          {message && <p className="mt-0.5 text-xs opacity-80">{message}</p>}
        </div>
      </div>
      <div className="flex items-center gap-2">
        {status === "error" && onRetry && (
          <Button variant="ghost" size="sm" onClick={onRetry}>
            Retry
          </Button>
        )}
        {onDismiss && (
          <button
            type="button"
            aria-label="Dismiss"
            onClick={onDismiss}
            className="rounded-md p-1 opacity-70 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  )
}