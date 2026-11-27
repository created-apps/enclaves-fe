import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Motion from '@/components/Motion'
import { BrochureProvider } from '@/components/Brochure'

const sans = localFont({
  variable: '--font-sans',
  display: 'swap',
  src: [
    { path: './fonts/be-vietnam-pro-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/be-vietnam-pro-latin-ext-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/be-vietnam-pro-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/be-vietnam-pro-latin-ext-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/be-vietnam-pro-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: './fonts/be-vietnam-pro-latin-ext-600-normal.woff2', weight: '600', style: 'normal' },
    { path: './fonts/be-vietnam-pro-latin-700-normal.woff2', weight: '700', style: 'normal' },
    { path: './fonts/be-vietnam-pro-latin-ext-700-normal.woff2', weight: '700', style: 'normal' },
    { path: './fonts/be-vietnam-pro-latin-800-normal.woff2', weight: '800', style: 'normal' },
    { path: './fonts/be-vietnam-pro-latin-ext-800-normal.woff2', weight: '800', style: 'normal' },
    { path: './fonts/be-vietnam-pro-latin-900-normal.woff2', weight: '900', style: 'normal' },
    { path: './fonts/be-vietnam-pro-latin-ext-900-normal.woff2', weight: '900', style: 'normal' },
  ],
})

const mono = localFont({
  variable: '--font-mono',
  display: 'swap',
  src: [
    { path: './fonts/jetbrains-mono-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/jetbrains-mono-latin-500-normal.woff2', weight: '500', style: 'normal' },
  ],
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://enclaves.create-ed.in'),
  title: 'CreatED Enclaves 2027',
  description: 'Eight ambitious hands-on projects. Four domains. One focused online week for students in Grades 7–11.',
  openGraph: {
    title: 'CreatED Enclaves 2027',
    description: 'Explore. Build. Showcase.',
    type: 'website',
    images: [{ url: '/images/og.png', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'CreatED Enclaves 2027', description: 'Explore. Build. Showcase.', images: ['/images/og.png'] },
}

export const viewport: Viewport = { themeColor: '#FFFDF3', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <BrochureProvider>
          <a className="skip" href="#main">Skip to content</a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <Motion />
        </BrochureProvider>
      </body>
    </html>
  )
}
