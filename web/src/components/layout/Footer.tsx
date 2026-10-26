import Link from 'next/link'
import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin, MessageCircle } from 'lucide-react'
import { brandConfig } from '@/lib/brand'
import { Button } from '@/components/ui/Button'

export function Footer() {
  return (
    <footer className="bg-surface-950 text-surface-300" role="contentinfo">
      <div className="container py-5xl lg:py-6xl">
        <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-5">
          {/* Brand column */}
          <div className="xl:col-span-2 space-y-6">
            <Link
              href="/"
              className="flex items-center gap-2 text-white hover:text-brand-300 transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-950 rounded-lg"
              aria-label={`${brandConfig.name} - Home`}
            >
              <svg
                className="w-10 h-10"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2.5" fill="none"/>
                <path d="M16 8v8l5 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="16" cy="16" r="4" fill="currentColor"/>
              </svg>
            </Link>
            
            <p className="body text-surface-400 max-w-xs">
              {brandConfig.description}
            </p>
            
            <div className="flex items-center gap-6">
              {Object.entries(brandConfig.social).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-surface-400 hover:text-brand-400 transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-950 rounded-lg p-1"
                  aria-label={`${platform.charAt(0).toUpperCase() + platform.slice(1)}`}
                >
                  {getSocialIcon(platform)}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation columns */}
          <nav aria-label="Company">
            <h3 className="heading-sm text-white mb-4">Company</h3>
            <ul className="space-y-3">
              {brandConfig.nav.footer.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-surface-400 hover:text-brand-400 transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-950 rounded"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Support">
            <h3 className="heading-sm text-white mb-4">Support</h3>
            <ul className="space-y-3">
              {brandConfig.nav.footer.support.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-surface-400 hover:text-brand-400 transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-950 rounded"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Legal">
            <h3 className="heading-sm text-white mb-4">Legal</h3>
            <ul className="space-y-3">
              {brandConfig.nav.footer.legal.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-surface-400 hover:text-brand-400 transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-950 rounded"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-5xl lg:mt-6xl pt-4 lg:pt-6 border-t border-white/10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <p className="body-sm text-surface-500">
              © {new Date().getFullYear()} {brandConfig.name}. All rights reserved.
            </p>
            
            <div className="flex items-center gap-4 text-surface-500">
              <a
                href={`mailto:${brandConfig.contact.email}`}
                className="flex items-center gap-2 hover:text-brand-400 transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-950 rounded"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span className="body-sm">{brandConfig.contact.email}</span>
              </a>
              
              <a
                href={`tel:${brandConfig.contact.phone}`}
                className="flex items-center gap-2 hover:text-brand-400 transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-950 rounded"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span className="body-sm">{brandConfig.contact.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

function getSocialIcon(platform: string) {
  const icons = {
    facebook: <Facebook className="w-5 h-5" aria-hidden="true" />,
    instagram: <Instagram className="w-5 h-5" aria-hidden="true" />,
    twitter: <Twitter className="w-5 h-5" aria-hidden="true" />,
    linkedin: <Linkedin className="w-5 h-5" aria-hidden="true" />,
  }
  
  return icons[platform as keyof typeof icons] || <span className="w-5 h-5" />
}