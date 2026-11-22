/** @type {import('next').NextConfig} */
import { getSeoRedirects } from './scripts/seo-redirects.cjs'

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
  async redirects() {
    return getSeoRedirects(process.env.SEO_SLUG_REDIRECTS)
  },
}

export default nextConfig
