/** @type {import('next').NextConfig} */
const nextConfig = {
  // Content (.v0-cms) and component source (registry/fluen) are read from disk with fs, which the
  // build cannot trace. Without this, Vercel functions ship without them and every lookup 404s.
  outputFileTracingIncludes: {
    '/**/*': ['./.v0-cms/**/*'],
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
