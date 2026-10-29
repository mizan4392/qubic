import { cn } from "@/lib/utils"

export interface BadgeProps {
  variant?: "default" | "success" | "warning" | "error" | "neutral" | "brand" | "accent"
  children: React.ReactNode
  className?: string
}

const variantClasses: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default: "bg-surface-100 text-surface-700",
  success: "bg-emerald-100 text-emerald-700",
  warning: "bg-amber-100 text-amber-700",
  error: "bg-red-100 text-red-700",
  neutral: "bg-surface-100 text-surface-600",
  brand: "bg-brand-100 text-brand-700",
  accent: "bg-accent-100 text-accent-700",
}

export function Badge({ variant = "default", children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}