import Link from 'next/link'
import { Mail, Phone, MapPin, Clock, Plane } from 'lucide-react'
import { brandConfig } from '@/lib/brand'
import type { SiteSettings } from '@/lib/types/api'

interface FooterProps {
  settings?: SiteSettings | null
}

export function Footer({ settings }: FooterProps) {
  const email = settings?.email?.trim()
  const phone = settings?.phone?.trim()
  const whatsapp = settings?.whatsapp?.trim()
  const address = settings?.address?.trim()
  const hours = settings?.hours?.trim()
  const siteName = settings?.siteName || brandConfig.name
  const tagline = settings?.tagline || brandConfig.tagline

  return (
    <footer className="border-t border-surface-200 bg-surface-950 text-surface-300 py-16 lg:py-24">
      <div className="container">
        <div className="grid md:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="md:col-span-4 lg:col-span-3">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 via-brand-500 to-accent-500 text-white flex items-center justify-center shadow-lg shadow-brand/25">
                <Plane className="w-5 h-5 -rotate-45" />
              </div>
              <div>
                <span className="font-bold text-lg text-white tracking-tight leading-none">
                  {siteName}
                </span>
                <span className="text-[11px] text-surface-500 font-medium tracking-wide uppercase mt-0.5">
                  Global Travel & Visas
                </span>
              </div>
            </div>
            <p className="text-surface-400 text-sm leading-relaxed max-w-xs">
              {tagline}
            </p>
            <div className="flex gap-4 mt-8">
              {settings?.socials?.facebook && (
                <a href={settings.socials.facebook} className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-surface-400 hover:text-brand-300 hover:bg-brand-600 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500" aria-label="Facebook">
                  <span className="sr-only">Facebook</span>
                </a>
              )}
              {settings?.socials?.instagram && (
                <a href={settings.socials.instagram} className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-surface-400 hover:text-brand-300 hover:bg-brand-600 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500" aria-label="Instagram">
                  <span className="sr-only">Instagram</span>
                </a>
              )}
              {settings?.socials?.twitter && (
                <a href={settings.socials.twitter} className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-surface-400 hover:text-brand-300 hover:bg-brand-600 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500" aria-label="Twitter">
                  <span className="sr-only">Twitter</span>
                </a>
              )}
            </div>
          </div>

          {/* Company */}
          <div className="md:col-span-2 lg:col-span-2">
            <h4 className="font-semibold text-white mb-6">Company</h4>
            <ul className="space-y-3">
              {brandConfig.nav.footer.company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-surface-400 text-sm hover:text-brand-300 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="md:col-span-2 lg:col-span-2">
            <h4 className="font-semibold text-white mb-6">Support</h4>
            <ul className="space-y-3">
              {brandConfig.nav.footer.support.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-surface-400 text-sm hover:text-brand-300 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-2 lg:col-span-2 hidden lg:block">
            <h4 className="font-semibold text-white mb-6">Legal</h4>
            <ul className="space-y-3">
              {brandConfig.nav.footer.legal.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-surface-400 text-sm hover:text-brand-300 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-2 lg:col-span-3">
            <h4 className="font-semibold text-white mb-6">Contact</h4>
            {email && (
              <a
                href={`mailto:${email}`}
                className="flex items-start gap-4 mb-4 p-4 rounded-2xl bg-white/5 border border-white/10 text-white transition-colors transition-background duration-150 ease-out hover:bg-white/10 hover:border-brand-300/50"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center shrink-0 transition group-hover:bg-brand-600 group-hover:text-white">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-surface-500 mb-1">Email Us</p>
                  <p className="text-base font-medium text-white leading-snug">{email}</p>
                </div>
              </a>
            )}
            {phone && (
              <a
                href={`tel:${phone}`}
                className="flex items-start gap-4 mb-4 p-4 rounded-2xl bg-white/5 border border-white/10 text-white transition-colors duration-150 ease-out hover:bg-white/10 hover:border-brand-300/50"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center shrink-0 transition group-hover:bg-brand-600 group-hover:text-white">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-surface-500 mb-1">Call Us</p>
                  <p className="text-base font-medium text-white leading-snug">{phone}</p>
                </div>
              </a>
            )}
            {address && (
              <div className="flex items-start gap-4 mb-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-10 h-10 rounded-xl bg-accent-100 text-accent-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-surface-500 mb-1">Our Office</p>
                  <p className="text-base font-medium text-white leading-snug">{address}</p>
                </div>
              </div>
            )}
            {hours && (
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-10 h-10 rounded-xl bg-surface-700 text-surface-300 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-surface-500 mb-1">Working Hours</p>
                  <p className="text-base font-medium text-white">{hours}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-surface-500">
          <p>© {new Date().getFullYear()} {siteName}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-brand-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-brand-300 transition-colors">Terms of Service</Link>
            <Link href="/cookies" className="hover:text-brand-300 transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
