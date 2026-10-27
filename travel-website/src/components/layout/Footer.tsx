import Link from 'next/link'
import { brandConfig } from '@/lib/brand'
import type { SiteSettings } from '@/lib/types/api'

interface FooterProps {
  settings?: SiteSettings | null
}

export function Footer({ settings }: FooterProps) {
  const email = settings?.email || brandConfig.contact.email
  const phone = settings?.phone || brandConfig.contact.phone
  const siteName = settings?.siteName || brandConfig.name
  const tagline = settings?.tagline || brandConfig.tagline

  return (
    <footer className="border-t border-surface-200 bg-surface-50 py-12">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-brand-600 mb-4">{siteName}</h3>
            <p className="body-sm text-surface-600">{tagline}</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {brandConfig.nav.footer.company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="body-sm text-surface-600 hover:text-brand-600">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              {brandConfig.nav.footer.support.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="body-sm text-surface-600 hover:text-brand-600">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="body-sm text-surface-600">{email}</p>
            <p className="body-sm text-surface-600">{phone}</p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-surface-200 text-center body-sm text-surface-500">
          © {new Date().getFullYear()} {siteName}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
