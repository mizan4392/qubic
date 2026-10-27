import Link from 'next/link'
import { type ReactNode } from 'react'
import { Button } from '@/components/ui/Button'

interface EmptyStateProps {
  title?: string
  description?: string
  action?: { label: string; href: string }
  icon?: ReactNode
}

export function EmptyState({ title = 'Nothing here yet', description = 'Check back soon.', action, icon }: EmptyStateProps) {
  return (
    <div className="text-center py-16 px-4">
      {icon && <div className="mb-4 flex justify-center opacity-40">{icon}</div>}
      <h3 className="text-lg font-semibold text-surface-900 mb-2">{title}</h3>
      <p className="text-surface-600 mb-6 max-w-md mx-auto">{description}</p>
      {action && (
        <Link href={action.href}><Button variant="secondary">
          {action.label}
        </Button></Link>
      )}
    </div>
  )
}
