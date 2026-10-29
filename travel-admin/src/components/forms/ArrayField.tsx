import { Plus, X, GripVertical } from "lucide-react"
import { Button } from "../ui/Button"

interface ArrayFieldProps {
  label: string
  values: string[]
  onChange: (values: string[]) => void
  placeholder?: string
  disabled?: boolean
  helpText?: string
}

export function ArrayField({ label, values, onChange, placeholder = "Add item...", disabled, helpText }: ArrayFieldProps) {
  const addItem = () => {
    onChange([...values, ""])
  }

  const updateItem = (index: number, value: string) => {
    const next = [...values]
    next[index] = value
    onChange(next)
  }

  const removeItem = (index: number) => {
    onChange(values.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-surface-700">{label}</label>
        <Button type="button" variant="ghost" size="sm" onClick={addItem} disabled={disabled}>
          <Plus className="h-4 w-4" />
          Add
        </Button>
      </div>
      <div className="space-y-2">
        {values.map((value, index) => (
          <div key={index} className="flex items-center gap-2">
            <GripVertical className="h-4 w-4 flex-shrink-0 text-surface-300" aria-hidden="true" />
            <input
              type="text"
              value={value}
              onChange={(e) => updateItem(index, e.target.value)}
              placeholder={placeholder}
              disabled={disabled}
              className="flex-1 rounded-lg border border-surface-300 bg-white px-3 py-2 text-sm text-surface-900 placeholder:text-surface-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent disabled:bg-surface-100 disabled:cursor-not-allowed"
            />
            <button
              type="button"
              aria-label={`Remove item ${index + 1}`}
              onClick={() => removeItem(index)}
              disabled={disabled}
              className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg text-surface-400 transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
      {values.length === 0 && (
        <p className="text-xs text-surface-400">No items yet. Click "Add" to add one.</p>
      )}
      {helpText && <p className="text-xs text-surface-400">{helpText}</p>}
    </div>
  )
}