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
        'sticky top-0 z-50 transition-all duration-300 backdrop-blur-md',
        scrolled
          ? 'bg-white/90 border-b border-surface-200/80 shadow-sm py-3'
          : 'bg-white/70 border-b border-surface-200/40 py-4'
      )}
    >
      <div className="container flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 to-brand-500 text-white flex items-center justify-center shadow-md shadow-brand-500/20 transition-transform duration-300 group-hover:scale-105">
            <Plane className="w-5 h-5 -rotate-45 transition-transform duration-300 group-hover:rotate-0" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg text-surface-950 tracking-tight leading-none group-hover:text-brand-600 transition-colors">
              {siteName}
            </span>
            <span className="text-[11px] text-surface-500 font-medium tracking-wide uppercase mt-0.5">
              Global Travel & Visas
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-surface-100/70 p-1.5 rounded-full border border-surface-200/60 shadow-inner">
          {brandConfig.nav.main.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'px-5 py-2 rounded-full text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-white text-surface-950 shadow-sm font-semibold'
                    : 'text-surface-600 hover:text-surface-950 hover:bg-white/50'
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
            <Button size="sm" className="rounded-full shadow-md shadow-brand-500/20 px-5">
              Book Consultation <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2.5 rounded-xl bg-surface-100 text-surface-700 hover:bg-surface-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-surface-200 shadow-xl p-6 animate-slide-down">
          <nav className="flex flex-col gap-2">
            {brandConfig.nav.main.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'px-4 py-3 rounded-xl text-base font-medium transition-all',
                    isActive
                      ? 'bg-brand-50 text-brand-700 font-semibold'
                      : 'text-surface-700 hover:bg-surface-100'
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>
          <div className="mt-6 pt-6 border-t border-surface-200">
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
              <Button size="lg" fullWidth className="rounded-xl shadow-md">
                Book Consultation <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}