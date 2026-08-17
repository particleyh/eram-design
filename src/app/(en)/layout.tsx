import type { Metadata, Viewport } from 'next'
import { SiteHeader } from '@/components/layout/header'
import { SiteFooter } from '@/components/layout/footer'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL('https://eram-design.com'),
  title: 'Web Design & App Development Company in Yemen | Eram Design',
  description: 'Eram Design is a web design and app development company in Yemen. We build modern corporate websites, e-commerce stores, mobile apps, and admin panels.',
  applicationName: 'Eram Design',
  keywords: 'web design company Yemen, app development Yemen, e-commerce development Yemen, admin panels, SEO web design',
  manifest: '/manifest.webmanifest',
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
  alternates: {
    canonical: 'https://eram-design.com/en/',
    languages: {
      'ar-YE': 'https://eram-design.com/',
      'en-US': 'https://eram-design.com/en/',
      'x-default': 'https://eram-design.com/',
    },
  },
  openGraph: {
    type: 'website',
    title: 'Web Design & App Development Company in Yemen | Eram Design',
    description: 'Eram Design builds fast websites, e-commerce stores, mobile apps, and admin panels with clean SEO foundations.',
    siteName: 'Eram Design',
    url: 'https://eram-design.com/en/',
    locale: 'en_US',
    alternateLocale: 'ar_YE',
    images: [{
      url: 'https://eram-design.com/brand/eram-web-design.png',
      width: 1200,
      height: 630,
      alt: 'Eram Design web design and app development company',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web Design & App Development Company in Yemen | Eram Design',
    description: 'Fast websites, e-commerce stores, mobile apps, admin panels, and SEO-ready builds.',
    images: ['https://eram-design.com/brand/eram-web-design.png'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/brand/eram-web-design.png',
  },
}

export default function EnglishLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <SiteHeader locale="en" />
      <main id="main-content" className="relative z-10 pt-24" dir="ltr">
        {children}
      </main>
      <SiteFooter locale="en" />
    </>
  )
}
