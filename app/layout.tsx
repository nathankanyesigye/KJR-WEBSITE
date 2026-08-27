import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: { default: 'KJR Investments Ltd | Supply, Transport, Clearing & Forwarding', template: '%s | KJR Investments Ltd' },
  description: 'KJR Investments Ltd provides supply, transport, clearing, and forwarding support for businesses moving goods across Uganda and East Africa.',
  keywords: ['KJR Investments Ltd Uganda', 'clearing and forwarding Uganda', 'cargo transport Uganda', 'freight forwarding Uganda', 'supply and logistics services Uganda'],
  metadataBase: new URL('https://kjrinvestments.example'),
  alternates: { canonical: '/' },
  openGraph: { title: 'KJR Investments Ltd | Moving business forward', description: 'Supply, transport, clearing, and forwarding support across Uganda and East Africa.', url: 'https://kjrinvestments.example', siteName: 'KJR Investments Ltd', type: 'website' },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#092332', width: 'device-width', initialScale: 1 }

const structuredData = { '@context': 'https://schema.org', '@type': ['Organization', 'LocalBusiness'], name: 'KJR Investments Ltd', description: 'Supply, transport, clearing, and forwarding services in Uganda and East Africa.', url: 'https://kjrinvestments.example', telephone: '[PHONE NUMBER – CONFIRM]', email: '[EMAIL ADDRESS – CONFIRM]', address: { '@type': 'PostalAddress', addressCountry: 'UG', streetAddress: '[PHYSICAL OFFICE ADDRESS – CONFIRM]' } }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background"><body className="antialiased"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
