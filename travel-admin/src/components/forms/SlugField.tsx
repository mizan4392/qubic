import { Check, AlertCircle } from "lucide-react"

interface SlugFieldProps {
  value: string
  onChange: (slug: string) => void
  error?: string
  disabled?: boolean
  autoDisabled?: boolean
  onToggleAuto: (auto: boolean) => void
}

export function SlugField({ value, onChange, error, disabled, autoDisabled, onToggleAuto }: SlugFieldProps) {
  const isValid = /^[a-z0-9-]+$/.test(value) && !value.startsWith("-") && !value.endsWith("-") && !value.includes("--")

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label htmlFor="slug" className="block text-sm font-medium text-surface-700">
          URL slug
        </label>
        <label className="flex items-center gap-2 text-xs text-surface-500">
          <input
            type="checkbox"
            checked={autoDisabled}
            onChange={(e) => onToggleAuto(e.target.checked)}
            disabled={disabled}
            className="h-3.5 w-3.5 rounded border-surface-300 text-brand-600 focus:ring-brand-500"
          />
          Generate from title
        </label>
      </div>
      <div className="relative">
        <input
          id="slug"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          spellCheck={false}
          className={`w-full rounded-lg border bg-white px-4 py-2.5 text-sm font-mono text-surface-900 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent disabled:bg-surface-100 disabled:cursor-not-allowed ${
            error
              ? "border-red-500 focus:ring-red-500"
              : isValid
                ? "border-surface-300 focus:border-brand-500"
                : "border-amber-400 focus:ring-amber-400"
          }`}
        />
        {value && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2">
            {isValid ? (
              <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-4 w-4 text-amber-500" aria-hidden="true" />
            )}
          </span>
        )}
      </div>
      {error ? (
        <p className="flex items-center gap-1.5 text-xs text-red-600">
          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
          {error}
        </p>
      ) : (
        <p className="text-xs text-surface-400">
          Lowercase letters, numbers, and hyphens only. Used in the page URL.
        </p>
      )}
    </div>
  )
}