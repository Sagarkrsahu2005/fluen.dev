/** @type {import('next').NextConfig} */
const nextConfig = {
  // The registry API and item pages read component source from disk at request time.
  outputFileTracingIncludes: {
    '/api/registry/**': ['./registry/fluen/*.tsx'],
    '/components/**': ['./registry/fluen/*.tsx'],
  },
  images: {
    unoptimized: true,
  },
  async headers() {
    return [{
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }]
  },
}

export default nextConfig
