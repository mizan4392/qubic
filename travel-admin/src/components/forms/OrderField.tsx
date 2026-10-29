interface OrderFieldProps {
  value: number
  onChange: (value: number) => void
  disabled?: boolean
}

export function OrderField({ value, onChange, disabled }: OrderFieldProps) {
  return (
    <div className="space-y-2">
      <label htmlFor="order" className="block text-sm font-medium text-surface-700">
        Display order
      </label>
      <input
        id="order"
        type="number"
        min={0}
        value={value}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        disabled={disabled}
        className="w-full max-w-28 rounded-lg border border-surface-300 bg-white px-4 py-2.5 text-sm text-surface-900 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent disabled:bg-surface-100 disabled:cursor-not-allowed"
      />
      <p className="text-xs text-surface-400">Lower numbers appear first.</p>
    </div>
  )
}