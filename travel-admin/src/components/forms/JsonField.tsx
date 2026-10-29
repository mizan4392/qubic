import { useState } from "react"

interface JsonFieldProps {
  label: string
  value: Record<string, unknown>
  onChange: (value: Record<string, unknown>) => void
  disabled?: boolean
  helpText?: string
}

export function JsonField({ label, value, onChange, disabled, helpText }: JsonFieldProps) {
  const [text, setText] = useState(JSON.stringify(value, null, 2))
  const [error, setError] = useState<string | null>(null)

  const handleChange = (raw: string) => {
    setText(raw)
    if (!raw.trim()) {
      onChange({})
      setError(null)
      return
    }
    try {
      const parsed = JSON.parse(raw)
      if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
        setError("Must be a JSON object")
        return
      }
      onChange(parsed as Record<string, unknown>)
      setError(null)
    } catch {
      setError("Invalid JSON")
    }
  }

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-surface-700">{label}</label>
      <textarea
        value={text}
        onChange={(e) => handleChange(e.target.value)}
        disabled={disabled}
        spellCheck={false}
        rows={6}
        className="w-full resize-y rounded-lg border border-surface-300 bg-white px-4 py-2.5 font-mono text-xs text-surface-900 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent disabled:bg-surface-100 disabled:cursor-not-allowed"
      />
      {error && <p className="text-xs text-red-600">{error}</p>}
      {helpText && !error && <p className="text-xs text-surface-400">{helpText}</p>}
    </div>
  )
}