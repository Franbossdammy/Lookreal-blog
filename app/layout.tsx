import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'LookReal Blog - Tips, Insights & Stories',
    template: '%s | LookReal Blog',
  },
  description: 'Tips, insights, and stories about local services, beauty, wellness, and entrepreneurship from the LookReal community.',
  keywords: ['lookreal', 'blog', 'beauty', 'wellness', 'services', 'vendor', 'marketplace', 'tips', 'lifestyle'],
  openGraph: {
    title: 'LookReal Blog',
    description: 'Tips, insights, and stories about local services, beauty, wellness, and entrepreneurship.',
    type: 'website',
    siteName: 'LookReal Blog',
  },
  twitter: {
    card: 'summary_large_image',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Righteous&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans antialiased bg-slate-950 text-white">{children}</body>
    </html>
  )
}
