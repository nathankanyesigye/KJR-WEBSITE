import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'KJR Investments Ltd | Clearing & Forwarding Across East Africa',
  description: 'Reliable customs clearance, freight forwarding, and cross-border logistics for businesses moving goods across East Africa.',
  keywords: ['clearing and forwarding Uganda', 'customs clearance', 'freight forwarding', 'East Africa logistics'],
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0d3941',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
