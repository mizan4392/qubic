'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Plane, Menu, X, ArrowRight } from 'lucide-react'
import { brandConfig } from '@/lib/brand'
import type { SiteSettings } from '@/lib/types/api'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'

interface HeaderProps {
  settings?: SiteSettings | null
}

export function Header({ settings }: HeaderProps) {
  const siteName = settings?.siteName || brandConfig.name
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-property: background-color, border-color, box-shadow, transform transition-duration-300 transition-timing-function-ease-out backdrop-blur-md border-b',
        scrolled
          ? 'bg-white/90 border-surface-200/80 shadow-sm py-3'
          : 'bg-white/70 border-surface-200/40 py-4'
      )}
    >
      <div className="container flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-brand-600 via-brand-500 to-accent-500 text-white flex items-center justify-center shadow-lg shadow-brand/25 transition-transform duration-300 ease-out group-hover:scale-105">
            <Plane className="w-6 h-6 -rotate-45 transition-transform duration-300 group-hover:rotate-0" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg text-surface-950 tracking-tight leading-none group-hover:text-brand-700 transition-colors">
              {siteName}
            </span>
            <span className="text-[11px] text-surface-500 font-medium tracking-wide uppercase mt-0.5">
              Global Travel & Visas
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {brandConfig.nav.main.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'text-sm font-medium transition-colors duration-200',
                  isActive
                    ? 'text-brand-600 font-semibold'
                    : 'text-surface-600 hover:text-brand-700'
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/contact">
            <Button size="sm" variant="primary" className="rounded-full shadow-brand px-6">
              Book Consultation <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-3 rounded-2xl bg-surface-100 text-surface-700 hover:bg-surface-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-surface-200 shadow-2xl p-8 animate-slide-down">
          <nav className="flex flex-col gap-1">
            {brandConfig.nav.main.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'px-4 py-4 rounded-2xl text-base font-medium transition-colors',
                    isActive
                      ? 'bg-brand-50 text-brand-700 font-semibold shadow-sm'
                      : 'text-surface-700 hover:bg-surface-50'
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>
          <div className="mt-8 pt-8 border-t border-surface-200">
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
              <Button size="lg" fullWidth variant="primary" className="rounded-xl shadow-brand">
                Book Consultation <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}