import type { Metadata } from 'next'
import { Barlow, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SITE_METADATA } from '@/lib/site-metadata'
import './globals.css'

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-barlow',
})

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_METADATA.url),
  title: {
    default: SITE_METADATA.title,
    template: `%s | ${SITE_METADATA.shortTitle}`,
  },
  description: SITE_METADATA.description,
  applicationName: SITE_METADATA.shortTitle,
  authors: [{ name: 'ExauLuc Studio' }],
  creator: 'ExauLuc Studio',
  publisher: 'ExauLuc Studio',
  generator: 'v0.app',
  alternates: {
    canonical: '/',
  },
  keywords: [
    'The Widowmaker',
    'ExauLuc Studio',
    'animated film',
    'Roblox animation',
    'cyber thriller',
    'sci-fi film',
  ],
  openGraph: {
    title: SITE_METADATA.shortTitle,
    description: SITE_METADATA.socialDescription,
    url: '/',
    siteName: SITE_METADATA.shortTitle,
    type: 'website',
    images: [
      {
        url: SITE_METADATA.socialPreviewImage,
        width: 1200,
        height: 630,
        alt: SITE_METADATA.socialPreviewAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_METADATA.shortTitle,
    description: SITE_METADATA.socialDescription,
    images: [
      {
        url: SITE_METADATA.socialPreviewImage,
        alt: SITE_METADATA.socialPreviewAlt,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${barlow.variable} ${playfairDisplay.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
