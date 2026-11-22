'use client'

import { type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?:
    'primary' | 'accent' | 'success' | 'warning' | 'error' | 'neutral' | 'published' | 'draft'
  size?: 'sm' | 'md' | 'lg'
  dot?: boolean
}

export function Badge({
  children,
  variant = 'neutral',
  size = 'md',
  dot = false,

  ...props
}: BadgeProps) {
  const variantClasses = {
    primary: 'bg-brand-100 text-brand-700 border border-brand-200/60',
    accent: 'bg-accent-100 text-accent-700 border border-accent-200/60',
    success: 'bg-green-100 text-green-700 border border-green-200/60',
    warning: 'bg-yellow-100 text-yellow-700 border border-yellow-200/60',
    error: 'bg-red-100 text-red-700 border border-red-200/60',
    neutral: 'bg-surface-100 text-surface-700 border border-surface-300/60',
    published: 'bg-green-100 text-green-700 border border-green-200/60',
    draft: 'bg-surface-100 text-surface-600 border border-surface-300/60',
  }

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs gap-1',
    md: 'px-3 py-1 text-xs gap-1.5',
    lg: 'px-4 py-1.5 text-sm gap-2',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-medium',
        'border border-transparent',
        sizeClasses[size],
        variantClasses[variant],
        props.className,
      )}
      {...props}
    >
      {dot && (
        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" aria-hidden="true" />
      )}
      {children}
    </span>
  )
}

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  removable?: boolean
  onRemove?: () => void
}

export function Tag({ children, removable, onRemove, ...props }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-lg bg-surface-100 text-surface-700 px-3 py-1 text-sm font-medium',
        removable && 'pr-2',
        props.className,
      )}
      {...props}
    >
      {children}
      {removable && (
        <button
          type="button"
          onClick={onRemove}
          className="ml-1.5 p-1 rounded-full hover:bg-surface-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          aria-label="Remove tag"
        >
          <svg
            className="w-3.5 h-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </span>
  )
}
