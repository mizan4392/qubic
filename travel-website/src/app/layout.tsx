import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { getPublicSiteSettings } from '@/lib/api/content'
import { getSiteUrl } from '@/lib/seo'
import { buildSiteStructuredData } from '@/lib/structured-data'
import { JsonLd } from '@/components/seo/JsonLd'
// @ts-ignore
import '@/styles/globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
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

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getPublicSiteSettings()
  const siteName = settings?.siteName?.trim()
  const description =
    settings?.seoDescription?.trim() ||
    settings?.tagline?.trim() ||
    'Travel information and services.'

  return {
    metadataBase: getSiteUrl(),
    title: {
      default: settings?.seoTitle?.trim() || siteName || 'Travel information',
      template: siteName ? `%s | ${siteName}` : '%s | Travel information',
    },
    description,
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
      url: '/',
      ...(siteName ? { siteName, title: siteName } : { title: description }),
      description,
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: 'Travel information, services, destinations, and guides',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      images: ['/opengraph-image'],
    },
    icons: {
      ...(settings?.faviconUrl ? { icon: settings.faviconUrl } : {}),
    },
    manifest: '/site.webmanifest',
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getPublicSiteSettings()
  const structuredData = buildSiteStructuredData(settings)

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`} color-scheme="dark">
      <head>
        <meta name="theme-color" content="#0a0a0a" media="(prefers-color-scheme: dark)" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
      </head>
      <body className="min-h-screen flex flex-col">
        {structuredData.length > 0 && <JsonLd data={structuredData} />}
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
