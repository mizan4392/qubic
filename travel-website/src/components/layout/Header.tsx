import Link from 'next/link'
import { brandConfig } from '@/lib/brand'
import type { SiteSettings } from '@/lib/types/api'

interface HeaderProps {
  settings?: SiteSettings | null
}

export function Header({ settings }: HeaderProps) {
  const siteName = settings?.siteName || brandConfig.name
  return (
    <header className="border-b border-surface-200 bg-white">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="font-bold text-xl text-brand-600">{siteName}</Link>
        <nav className="hidden md:flex items-center gap-6">
          {brandConfig.nav.main.map((item) => (
            <Link key={item.href} href={item.href} className="text-surface-600 hover:text-brand-600 transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
