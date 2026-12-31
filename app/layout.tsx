import type { Metadata } from 'next'
import './globals.css'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://blog.lookreal.beauty'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'LookReal Blog — Beauty, wellness & the people behind them',
    template: '%s | LookReal Blog',
  },
  description:
    'Guides, stories and practical advice on beauty, wellness and running a beauty business, from the LookReal team.',
  keywords: ['lookreal', 'blog', 'beauty', 'wellness', 'salon', 'vendor', 'lagos', 'tips', 'lifestyle'],
  icons: {
    icon: '/favicon.png',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'LookReal Blog',
    description: 'Guides, stories and practical advice on beauty, wellness and running a beauty business.',
    type: 'website',
    siteName: 'LookReal Blog',
    images: [{ url: '/assets/logo.png', width: 512, height: 512 }],
  },
  twitter: {
    card: 'summary_large_image',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,300..900,0..100,0..1;1,9..144,300..900,0..100,0..1&family=Outfit:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-white text-ink">{children}</body>
    </html>
  )
}
