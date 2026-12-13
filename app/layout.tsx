import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Sidebar from '@/components/Sidebar'

export const metadata: Metadata = {
  ...(process.env.NEXT_PUBLIC_SITE_URL ? { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL) } : {}),
  title: { default: 'QuickKit — Everyday tools, made simple', template: '%s | QuickKit' },
  description: 'Free, simple online tools for calculations, text, images, PDFs and more. Get everyday tasks done in a snap with QuickKit.',
  applicationName: 'QuickKit',
  robots: { index: true, follow: true },
  openGraph: { title: 'QuickKit — Everyday tools, made simple', description: 'Free online tools to calculate, convert and create.', type: 'website' }
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header /><div className="app-layout"><Sidebar /><div className="main-column">{children}<Footer /></div></div></body></html>
}
