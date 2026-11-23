'use client'

import { forwardRef, type HTMLAttributes, type ReactNode, type ForwardRefExoticComponent, type RefAttributes } from 'react'
import { cn } from '@/lib/utils'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'hover' | 'interactive' | 'padded'
  children: ReactNode
}

const variantClasses = {
  default: 'bg-white rounded-3xl border border-surface-200 shadow-travel-sm',
  hover: 'bg-white rounded-3xl border border-surface-200 shadow-travel-sm transition-transform transition-shadow duration-300 ease-out hover:shadow-travel-xl hover:border-brand-300 hover:-translate-y-2',
  interactive: 'bg-white rounded-3xl border border-surface-200 shadow-travel-sm transition-transform transition-shadow duration-300 ease-out hover:shadow-travel-xl hover:border-brand-300 hover:-translate-y-2 hover:shadow-brand/20 cursor-pointer',
  padded: 'bg-white rounded-3xl border border-surface-200 shadow-travel-sm p-6 lg:p-8',
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(variantClasses[variant] ?? variantClasses.default, className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Card.displayName = 'Card'

export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {}

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("px-6 py-4 lg:px-6 lg:py-6 border-b border-surface-200", className)} {...props}>
        {children}
      </div>
    )
  }
)

CardHeader.displayName = 'CardHeader'

export interface CardContentProps extends HTMLAttributes<HTMLDivElement> {}

export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("p-6 lg:p-6", className)} {...props}>
        {children}
      </div>
    )
  }
)

CardContent.displayName = 'CardContent'

export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {}

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("px-6 py-4 lg:px-6 lg:py-4 border-t border-surface-200", className)} {...props}>
        {children}
      </div>
    )
  }
)

CardFooter.displayName = 'CardFooter'

export { Card }
