'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Sun, Moon, ChevronDown } from 'lucide-react'
import { brandConfig } from '@/lib/brand'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isThemeDark, setIsThemeDark] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    setIsThemeDark(mediaQuery.matches)
    const handler = (e: MediaQueryListEvent) => setIsThemeDark(e.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-sticky transition-all duration-normal',
        'bg-white/95 backdrop-blur-lg border-b border-surface-200',
        isScrolled && 'shadow-sm bg-white/98'
      )}
      role="banner"
    >
      <nav className="container" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 text-brand-600 hover:text-brand-700 transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 rounded-lg"
            aria-label={`${brandConfig.name} - Home`}
          >
            <svg
              className="w-8 h-8 lg:w-10 lg:h-10"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2.5" fill="none"/>
              <path d="M16 8v8l5 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="16" cy="16" r="4" fill="currentColor"/>
            </svg>
            <span className="hidden lg:block font-display font-bold text-xl lg:text-2xl">
              {brandConfig.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-8">
            {brandConfig.nav.main.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-surface-700 hover:text-brand-600 transition-colors duration-fast px-2 py-2 rounded-lg hover:bg-surface-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 rounded-lg"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex lg:items-center lg:gap-3">
            <Link
              href="/contact"
              className="btn btn-ghost btn-sm hidden sm:inline-flex"
            >
              Get in Touch
            </Link>
            <Link
              href="/contact"
              className="btn btn-primary btn-sm"
            >
              Start Planning
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden btn btn-ghost btn-icon p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-menu"
          className={cn(
            'lg:hidden overflow-hidden transition-all duration-slow ease-out-expo',
            isMobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
          )}
          role="navigation"
          aria-label="Mobile navigation"
        >
          <div className="px-4 pb-6 space-y-2">
            {brandConfig.nav.main.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-4 py-3 text-base font-medium text-surface-700 hover:text-brand-600 hover:bg-surface-100 rounded-xl transition-colors duration-fast"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-surface-200 flex flex-col gap-3">
              <Link href="/contact" className="btn btn-outline btn-lg w-full">
                Get in Touch
              </Link>
              <Link href="/contact" className="btn btn-primary btn-lg w-full">
                Start Planning
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}