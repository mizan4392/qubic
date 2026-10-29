import { CheckCircle2, AlertTriangle, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface ToastProps {
  message: string
  type?: "success" | "error"
  onDismiss?: () => void
}

export function Toast({ message, type = "success", onDismiss }: ToastProps) {
  return (
    <div
      role={type === "error" ? "alert" : "status"}
      aria-live="polite"
      className={cn(
        "flex items-center gap-3 rounded-xl border px-4 py-3 text-sm shadow-lg",
        type === "success"
          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
          : "border-red-200 bg-red-50 text-red-800",
      )}
    >
      {type === "success" ? (
        <CheckCircle2 className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
      ) : (
        <AlertTriangle className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
      )}
      <span className="flex-1">{message}</span>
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
  )
}