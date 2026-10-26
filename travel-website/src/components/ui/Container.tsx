'use client'

import { type HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'narrow' | 'wide'
}

export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, variant = 'default', children, ...props }, ref) => {
    const variantClasses = {
      default: 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8',
      narrow: 'mx-auto max-w-3xl px-4 sm:px-6 lg:px-8',
      wide: 'mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8',
    }

    return (
      <div ref={ref} className={cn(variantClasses[variant], className)} {...props}>
        {children}
      </div>
    )
  },
)

Container.displayName = 'Container'
