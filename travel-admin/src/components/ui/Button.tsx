'use client'

import { type ButtonHTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent' | 'destructive'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm' | 'icon-lg'
  isLoading?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  fullWidth?: boolean
  as?: 'a' | 'button'
  href?: string
}

function Button({
      children,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      className,
      disabled,
      type = 'button',
      as = 'button',
      href,
      ...props
    }: ButtonProps) {
    const baseClasses = 'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'
    
    const variantClasses = {
      primary: 'bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800 shadow-brand focus-visible:ring-brand-500',
      secondary: 'bg-surface-100 text-surface-900 hover:bg-surface-200 active:bg-surface-300 focus-visible:ring-surface-400',
      outline: 'border-2 border-surface-300 bg-transparent text-surface-700 hover:bg-surface-50 hover:border-surface-400 focus-visible:ring-surface-400',
      ghost: 'bg-transparent text-surface-700 hover:bg-surface-100 focus-visible:ring-surface-400',
      accent: 'bg-accent-500 text-white hover:bg-accent-600 active:bg-accent-700 shadow-accent focus-visible:ring-accent-500',
      destructive: 'bg-red-600 text-white hover:bg-red-700 active:bg-red-800 focus-visible:ring-red-500',
    }
    
    const sizeClasses = {
      xs: 'px-3 py-1.5 text-xs gap-1.5',
      sm: 'px-4 py-2 text-sm gap-1.5',
      md: 'px-6 py-3 text-sm gap-2',
      lg: 'px-8 py-4 text-base gap-2',
      icon: 'p-3 rounded-lg',
      'icon-sm': 'p-2 rounded-md',
      'icon-lg': 'p-4 rounded-xl',
    }
    
    const widthClass = fullWidth ? 'w-full' : ''

    const buttonClassName = cn(
        'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-fast',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        widthClass,
        className,
      )
    const content = isLoading ? (
        <>
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span className="sr-only">Loading...</span>
        </>
      ) : (
        <>
          {leftIcon && <span aria-hidden="true">{leftIcon}</span>}
          {children}
          {rightIcon && <span aria-hidden="true">{rightIcon}</span>}
        </>
      )

    if (as === 'a' && href) {
      return (
        <a
          href={href}
          className={buttonClassName}
          aria-disabled={disabled || isLoading || undefined}
        >
          {content}
        </a>
      )
    }

    return (
      <button
        type={type}
        disabled={disabled || isLoading}
        className={buttonClassName}
        {...props}
      >
        {content}
      </button>
    )
}

export { Button }