import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { PUBLIC_API } from '@/lib/api/public'
import type { SiteSettings } from '@/lib/types/api'
// @ts-ignore
import '@/styles/globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'Qubic International Travel | Your World, Simplified.',
    template: '%s | Qubic International Travel',
  },
  description:
    'Premium travel services including visa assistance, curated destinations, and expert travel guides. Your world, simplified.',
  keywords: ['travel', 'visa', 'destinations', 'guides', 'tourism', 'vacation', 'holiday'],
  authors: [{ name: 'Qubic International Travel' }],
  creator: 'Qubic International Travel',
  publisher: 'Qubic International Travel',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Qubic International Travel',
    title: 'Qubic International Travel | Your World, Simplified.',
    description:
      'Premium travel services including visa assistance, curated destinations, and expert travel guides.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Qubic International Travel',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Qubic International Travel',
    description:
      'Premium travel services including visa assistance, curated destinations, and expert travel guides.',
    images: ['/og-image.jpg'],
    creator: '@qubictravel',
  },

  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  let settings: SiteSettings | null = null
  try {
    settings = await PUBLIC_API.siteSettings()
  } catch {
    settings = null
  }
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
      </head>
      <body className="min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-white focus:text-brand-600"
        >
          Skip to main content
        </a>
        <Header settings={settings} />
        <main id="main-content" className="flex-1" role="main">
          {children}
        </main>
        <Footer settings={settings} />
      </body>
    </html>
  )
}
