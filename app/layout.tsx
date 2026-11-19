import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SmoothScrollProvider } from '@/components/SmoothScroll'
import { ClientWrapper } from '@/components/ClientWrapper'
import { DEFAULT_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/seo'
import './globals.css'

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: '--font-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-mono',
  display: 'swap',
})

const HOME_TITLE = 'ASTRO | Enter the Astroverse'
const OG_IMAGE = { url: '/og/default.jpg', width: 1200, height: 630, alt: HOME_TITLE }

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: HOME_TITLE,
  description: DEFAULT_DESCRIPTION,
  keywords: ['ASTRO', 'Astroverse', 'trading cards', 'sci-fi comic', 'Astro Kit', 'collectible cards'],
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    url: '/',
    title: HOME_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
}

const ORGANIZATION_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'ASTRO',
  url: SITE_URL,
  logo: `${SITE_URL}/image/logo1.png`,
  sameAs: ['https://www.instagram.com/enter.astroverse'],
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0a0a0f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased bg-[#050508] text-[#e8e8ec] overflow-x-hidden">
        <SmoothScrollProvider>
          <ClientWrapper>
            {children}
          </ClientWrapper>
        </SmoothScrollProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
        />
        <Analytics />
      </body>
    </html>
  )
}