import { Toggle } from "../ui/Toggle"

interface FeaturedFieldProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label?: string
  description?: string
  disabled?: boolean
}

export function FeaturedField({ checked, onChange, label = "Featured", description = "Show on the homepage", disabled }: FeaturedFieldProps) {
  return (
    <Toggle checked={checked} onChange={onChange} label={label} description={description} disabled={disabled} />
  )
}