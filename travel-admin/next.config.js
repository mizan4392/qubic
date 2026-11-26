/** @type {import('next').NextConfig} */

const nextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  experimental: {
    agentUpgrade: 'security',
  },
}

export default nextConfig
