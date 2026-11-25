/** @type {import('next').NextConfig} */
import { getSeoRedirects } from './scripts/seo-redirects.cjs'

// Origin the public website is allowed to reach for API calls and images.
// Derived from NEXT_PUBLIC_API_BASE_URL so it can be changed per environment
// (e.g. http://localhost:4000 in dev, https://api.example.com in prod) without
// editing this file. Falls back to the local dev origin for safety.
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api/v1';
const API_ORIGIN = new URL(API_BASE_URL).origin;

const nextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'your-api-domain.com',
      },
      {
        protocol: 'https',
        hostname: 'your-cdn-domain.com',
      },
    ],
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
  async redirects() {
    return getSeoRedirects(process.env.SEO_SLUG_REDIRECTS)
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Content-Security-Policy',
            value: `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https: ${API_ORIGIN}; font-src 'self'; connect-src 'self' https://your-api-domain.com ${API_ORIGIN};`,
          },
        ],
      },
    ]
  },
}

export default nextConfig
