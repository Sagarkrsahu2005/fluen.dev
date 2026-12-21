import { Analytics } from '@vercel/analytics/next'
import { Geist, Geist_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import { SITE_URL } from '@/lib/site'
import { DevAgentation } from '@/components/dev-agentation'
import './globals.css'
import './marketplace.css'
import './brand.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: { default: 'Fluen', template: '%s | Fluen' },
  description: 'React components and agent skills. Free components install with the shadcn CLI and include an MIT license file.',
  applicationName: 'Fluen',
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: 'Fluen',
    description: 'React components and agent skills. Free components install with the shadcn CLI and include an MIT license file.',
    siteName: 'Fluen',
    type: 'website',
    images: [{ url: '/brand/fluen-og-image.png', width: 1200, height: 630, alt: 'Fluen logo' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fluen',
    description: 'React components and agent skills. Free components install with the shadcn CLI and include an MIT license file.',
    images: ['/brand/fluen-og-image.png'],
  },
  icons: {
    icon: [
      { url: '/brand/fluen-favicon.svg', type: 'image/svg+xml', sizes: 'any' },
      { url: '/brand/fluen-favicon-dark.svg', type: 'image/svg+xml', sizes: 'any', media: '(prefers-color-scheme: dark)' },
      { url: '/favicon.ico', type: 'image/x-icon', sizes: 'any' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [{ url: '/apple-touch-icon.png', type: 'image/png', sizes: '180x180' }],
  },
  manifest: '/manifest.webmanifest',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#111210',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background" data-scroll-behavior="smooth"><body className={`${geist.variable} ${geistMono.variable} antialiased`}>{children}{process.env.NODE_ENV === 'production' && <Analytics />}{process.env.NODE_ENV === 'development' && <DevAgentation />}</body></html>
}
