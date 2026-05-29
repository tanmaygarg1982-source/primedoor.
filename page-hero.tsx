import type { Metadata } from 'next'
import { Inter, Cormorant_Garamond } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { FloatingActions } from '@/components/floating-actions'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Prime Doors — Luxury Wooden Doors, Closets & Built-in Furniture | Chandigarh',
  description:
    'Prime Doors crafts premium wooden doors, luxury main entry doors, closets, wall cladding and built-in furniture for modern luxury homes in Chandigarh and across India.',
  generator: 'v0.app',
  keywords: [
    'wooden doors Chandigarh',
    'luxury wooden doors',
    'interior doors',
    'exterior doors',
    'premium doors India',
    'custom wooden doors',
    'modern doors Chandigarh',
  ],
  openGraph: {
    title: 'Prime Doors — Crafted for Luxury Living',
    description:
      'Premium wooden doors, closets, wall cladding and built-in furniture designed for modern homes.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`bg-background ${inter.variable} ${cormorant.variable}`}>
      <body className="font-sans antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <FloatingActions />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
