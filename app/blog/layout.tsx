import type { Metadata } from 'next'
import { Suspense } from 'react'

export const metadata: Metadata = {
  title: 'Articles',
  description: 'Browse all articles on LookReal Blog - tips, insights, and stories about beauty, wellness, services, and entrepreneurship.',
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <Suspense>{children}</Suspense>
}
