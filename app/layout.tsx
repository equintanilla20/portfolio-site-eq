import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const viewport: Viewport = {
  themeColor: '#f6ad55',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://equintanilla.dev'),
  title: 'EQ - Portfolio',
  description: 'Ezekiel Quintanilla - Software Engineer Portfolio',
  keywords: ['software engineer', 'portfolio', 'react', 'nextjs', 'typescript'],
  authors: [{ name: 'Ezekiel Quintanilla' }],
  creator: 'Ezekiel Quintanilla',
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  openGraph: {
    title: 'EQ - Portfolio',
    description: 'Software Engineer Portfolio',
    url: 'https://equintanilla.dev',
    siteName: 'EQ Portfolio',
    images: [
      {
        url: '/banner.png',
        width: 1200,
        height: 630,
        alt: 'Ezekiel Quintanilla Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EQ - Portfolio',
    description: 'Software Engineer Portfolio',
    images: ['/banner.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
